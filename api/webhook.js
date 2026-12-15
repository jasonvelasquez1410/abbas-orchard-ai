const axios = require('axios');
const { generateAIResponse } = require('../ai-agent');
const { dispatchLead } = require('./_dispatcher');

// In-memory conversation session history per Facebook/IG sender ID (warm lambda cache)
const messengerSessions = new Map();
// Deduplication cache to prevent duplicate replies when users tap an ad button repeatedly
const recentMessageMap = new Map();
const processedMids = new Set();
// Human takeover map: silences AI for 24 hours when a human admin replies via Meta Business Suite
const humanTakeoverMap = new Map();
const HUMAN_TAKEOVER_MS = 24 * 60 * 60 * 1000;
// Lead dispatch deduplication: prevents sending multiple emails for the same parent chat within 30 minutes
const recentLeadDispatchMap = new Map();
const LEAD_DISPATCH_COOLDOWN_MS = 30 * 60 * 1000;

/**
 * Meta Graph API Version
 */
const GRAPH_API_VERSION = 'v20.0';

/**
 * The Abba's Orchard School - Production Meta Facebook Messenger Webhook Handler
 * Supports:
 * - GET: Webhook challenge verification handshake
 * - POST: Incoming message & postback handler with Gemini 2.0 Flash + True Montessori Pedagogical Engine
 */
module.exports = async function handler(req, res) {
  // --------------------------------------------------------------------------
  // GET: Webhook Verification Handshake for Meta Developer Dashboard
  // --------------------------------------------------------------------------
  if (req.method === 'GET') {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    const VERIFY_TOKEN = process.env.META_VERIFY_TOKEN || 'abbas_orchard_meta_verify_token_2026';

    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      console.log('✅ Meta Webhook Verification Handshake Successful on Vercel!');
      return res.status(200).send(challenge);
    }
    console.warn('❌ Meta Webhook Verification Failed: Token mismatch or invalid mode.');
    return res.status(403).send('Forbidden: Verification token mismatch');
  }

  // --------------------------------------------------------------------------
  // POST: Incoming Messenger Event Processor
  // --------------------------------------------------------------------------
  if (req.method === 'POST') {
    // Emergency / Maintenance Pause Switch — set AI_MESSENGER_PAUSED=true in Vercel env to pause
    const isAiPaused = process.env.AI_MESSENGER_PAUSED === 'true';
    if (isAiPaused) {
      console.log('⏸️ [MESSENGER AI PAUSED] Event received and acknowledged silently while AI is paused for updates.');
      return res.status(200).send('EVENT_RECEIVED');
    }

    const body = req.body;

    if (body && (body.object === 'page' || body.object === 'instagram')) {
      const isInstagram = body.object === 'instagram';
      const pageAccessToken = process.env.META_PAGE_ACCESS_TOKEN || 'EAAaF7RUQZBu8BTOKzpgGxgfIZAbeZCkfIaOo4MpBu65ZAiwhqXNYS9PanwZCiDwzu609kfCc30g1eALyd4P8GMYGYyW3DekLFykIw0GoLZBV71DRasuETi60mdKVnf0rB8sYQLHIhK12KKaYWfLd10b8o5HMuK4MS0GXYZC6eEcljpQnC9SqnoKe3gabXpHGiYLMsKvH0v3LDMdBcrICZATP';
      const activeAccessToken = isInstagram ? (process.env.META_IG_ACCESS_TOKEN || pageAccessToken) : pageAccessToken;
      const channelKey = isInstagram ? 'instagram_dm' : 'facebook_messenger';
      const channelLabel = isInstagram ? 'INSTAGRAM DM' : 'MESSENGER';

      if (!activeAccessToken) {
        console.warn(`⚠️ Meta webhook received ${channelLabel} message, but access token is not configured.`);
        return res.status(200).send('EVENT_RECEIVED');
      }

      try {
        for (const entry of body.entry || []) {
          for (const webhookEvent of entry.messaging || []) {
            // Detect human admin takeover via is_echo (messages sent by Page/IG staff without our bot's app_id)
            if (webhookEvent.message?.is_echo) {
              const recipientId = webhookEvent.recipient?.id;
              const isSentByBot = Boolean(webhookEvent.message?.app_id);
              if (!isSentByBot && recipientId) {
                const takeoverKey = `${channelKey}:${recipientId}`;
                humanTakeoverMap.set(takeoverKey, Date.now());
                console.log(`🙋 [HUMAN TAKEOVER] Admin replied to ${recipientId} on ${channelLabel} — AI silenced for 24h.`);
              } else {
                console.log(`ℹ️ Skipping bot echo message on ${channelLabel}.`);
              }
              continue;
            }

            const senderPsid = webhookEvent.sender?.id;
            if (!senderPsid) continue;

            // Respect Human Takeover: if an admin replied in this thread within the last 24h, stay silent
            const takeoverKey = `${channelKey}:${senderPsid}`;
            const takeoverTime = humanTakeoverMap.get(takeoverKey);
            if (takeoverTime && (Date.now() - takeoverTime) < HUMAN_TAKEOVER_MS) {
              console.log(`🤫 [AI SILENCED - HUMAN TAKEOVER] Skipping auto-reply for ${senderPsid} (admin active).`);
              continue;
            }

            // Extract text from standard message, quick reply, or postback button
            let incomingText = null;
            if (webhookEvent.message && webhookEvent.message.text) {
              incomingText = webhookEvent.message.text;
            } else if (webhookEvent.message?.quick_reply?.payload) {
              incomingText = webhookEvent.message.quick_reply.payload;
            } else if (webhookEvent.postback?.payload) {
              incomingText = webhookEvent.postback.payload;
            } else if (webhookEvent.postback?.title) {
              incomingText = webhookEvent.postback.title;
            }

            if (!incomingText) continue;

            // Deduplicate: skip identical Meta message IDs or rapid repeated taps (within 15 seconds)
            const msgMid = webhookEvent.message?.mid;
            if (msgMid && processedMids.has(msgMid)) {
              console.log(`ℹ️ Skipping duplicate webhook delivery for mid: ${msgMid}`);
              continue;
            }
            if (msgMid) {
              processedMids.add(msgMid);
              if (processedMids.size > 500) processedMids.clear();
            }

            const dedupeKey = `${channelKey}:${senderPsid}`;
            const normalizedIncoming = incomingText.trim().toLowerCase();
            const prevMsg = recentMessageMap.get(dedupeKey);
            const nowMs = Date.now();
            if (prevMsg && prevMsg.text === normalizedIncoming && (nowMs - prevMsg.time) < 15000) {
              console.log(`ℹ️ Skipping rapid duplicate message from ${senderPsid}: "${incomingText}"`);
              continue;
            }
            recentMessageMap.set(dedupeKey, { text: normalizedIncoming, time: nowMs });

            console.log(`📩 [${channelLabel} INCOMING] From ID: ${senderPsid} | Message: "${incomingText}"`);

            try {
              // 1. Send 'mark_seen' and 'typing_on' indicators (Facebook Messenger)
              if (!isInstagram) {
                await sendGraphAction(senderPsid, activeAccessToken, 'mark_seen');
                await sendGraphAction(senderPsid, activeAccessToken, 'typing_on');
              }

              // 2. Retrieve or hydrate multi-turn conversation history (survives Vercel cold starts)
              const sessionKey = `${channelKey}:${senderPsid}`;
              if (!messengerSessions.has(sessionKey)) {
                const hydrated = !isInstagram
                  ? await fetchRecentMessengerHistory(senderPsid, activeAccessToken)
                  : [];
                messengerSessions.set(sessionKey, hydrated);
              }
              const history = messengerSessions.get(sessionKey);

              // 3. Generate intelligent AI response via unified Montessori engine
              const aiResult = await generateAIResponse(incomingText, history, null);
              const replyText = aiResult.reply || "Welcome to The Abba's Orchard School! How may I assist your family with admissions across our 15+ campuses?";

              // 4. Update session memory (capped at 16 messages / 8 turns)
              history.push({ role: 'user', content: incomingText });
              history.push({ role: 'model', content: replyText });
              if (history.length > 16) history.splice(0, 2);

              // 5. Send message chunks safely (1,000 char limit for IG DM, 2,000 char limit for Messenger)
              await sendSplitMessages(senderPsid, activeAccessToken, replyText, isInstagram ? 950 : 1900);

              // 6. Dispatch lead notification (deduplicated: max 1 email per parent/campus every 30 mins unless new contact provided)
              if (aiResult.dispatch) {
                const targetTo = aiResult.dispatch.to || 'admissions@theabbasorchard.edu.ph';
                const leadKey = `${channelKey}:${senderPsid}:${targetTo}`;
                const lastDispatched = recentLeadDispatchMap.get(leadKey);
                const hasRealContact = Boolean(aiResult.dispatch.parentContact && !/captured via ai|pending/i.test(aiResult.dispatch.parentContact));
                const withinCooldown = lastDispatched && (Date.now() - lastDispatched.time) < LEAD_DISPATCH_COOLDOWN_MS;

                if (!withinCooldown || (hasRealContact && !lastDispatched?.hadContact)) {
                  recentLeadDispatchMap.set(leadKey, { time: Date.now(), hadContact: hasRealContact });
                  console.log(`⚡ [LEAD CAPTURED VIA ${channelLabel}]:`, aiResult.dispatch);
                  try {
                    await dispatchLead(aiResult.dispatch, channelKey);
                  } catch (dispErr) {
                    console.warn(`${channelLabel} lead dispatch warning:`, dispErr.message);
                  }
                } else {
                  console.log(`ℹ️ Skipping duplicate lead email for ${senderPsid} -> ${targetTo} (already dispatched within 30m).`);
                }
              }

            } catch (eventErr) {
              console.error(`❌ Error processing ${channelLabel} event:`, eventErr.response?.data || eventErr.message);
            } finally {
              if (!isInstagram) {
                await sendGraphAction(senderPsid, activeAccessToken, 'typing_off');
              }
            }
          }
        }
      } catch (err) {
        console.error('❌ Error in entry loop:', err.message);
      }

      // Return 200 OK after async tasks are completed so Vercel Lambda does not freeze prematurely
      return res.status(200).send('EVENT_RECEIVED');
    }

    return res.status(404).send('Not Found');
  }

  return res.status(405).send('Method Not Allowed');
};

/**
 * Hydrates recent conversation turns from Meta Graph API so serverless cold starts
 * never lose context (campus, child's age, etc.) mid-conversation.
 */
async function fetchRecentMessengerHistory(senderPsid, token) {
  try {
    const resp = await axios.get(
      `https://graph.facebook.com/${GRAPH_API_VERSION}/me/conversations`,
      {
        params: {
          user_id: senderPsid,
          fields: 'messages.limit(10){message,from}',
          access_token: token
        },
        timeout: 4000
      }
    );
    const messages = resp.data?.data?.[0]?.messages?.data || [];
    if (!messages.length) return [];

    // Graph API returns newest-first; reverse to chronological order and exclude the latest incoming message
    const ordered = messages.slice(1).reverse();
    return ordered
      .filter(m => m && m.message && m.message.trim())
      .map(m => ({
        role: m.from?.id === senderPsid ? 'user' : 'model',
        content: m.message.trim()
      }))
      .slice(-10);
  } catch (err) {
    console.warn('⚠️ Could not hydrate Messenger history from Graph API:', err.response?.data?.error?.message || err.message);
    return [];
  }
}

/**
 * Send Messenger typing or mark_seen actions
 */
async function sendGraphAction(recipientPsid, token, action) {
  try {
    await axios.post(
      `https://graph.facebook.com/${GRAPH_API_VERSION}/me/messages?access_token=${token}`,
      {
        recipient: { id: recipientPsid },
        sender_action: action
      },
      { timeout: 4000 }
    );
  } catch (err) {
    // Non-critical action error
  }
}

/**
 * Strips Markdown formatting (asterisks, headers, raw pipe tables) so messages
 * render as clean, natural text on Facebook Messenger (PC, Meta Business Suite, and Mobile).
 */
function formatForMessenger(rawText) {
  if (!rawText) return '';

  const lines = String(rawText).split('\n');
  const formattedLines = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Skip Markdown table separator lines like |---|---|---|
    if (/^\|[\s:-]+(?:\|[\s:-]+)+\|?$/.test(trimmed)) {
      continue;
    }

    // Convert Markdown pipe table rows into clean Messenger bullet lines
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const cells = trimmed
        .slice(1, -1)
        .split('|')
        .map(c => c.replace(/\*\*/g, '').replace(/\*/g, '').trim())
        .filter(Boolean);

      // Skip table header rows
      if (
        cells.length >= 2 &&
        (/^(Payment Plan|Level \/ Program)$/i.test(cells[0]))
      ) {
        continue;
      }

      if (cells.length === 3) {
        // Single-level tuition table: Payment Plan | Schedule & Terms | Amount
        formattedLines.push(`• ${cells[0]}: ${cells[2]} (${cells[1]})`);
        continue;
      }

      if (cells.length >= 8) {
        // Full-campus tuition table: Level | Age | Whole | 15% DP | Annual | Semi | Qtr | Monthly
        formattedLines.push(`• ${cells[0]} (${cells[1]})`);
        formattedLines.push(`  Whole Year: ${cells[2]} | 15% DP: ${cells[3]} | Monthly (10x): ${cells[7]}`);
        continue;
      }

      if (cells.length > 0) {
        formattedLines.push(`• ${cells.join(' — ')}`);
        continue;
      }
    }

    let cleaned = line;
    // Strip Markdown headings (### Title -> Title)
    cleaned = cleaned.replace(/^\s*#{1,6}\s+/, '');
    // Convert leading Markdown bullet (* item or - item) to clean unicode bullet
    cleaned = cleaned.replace(/^\s*[\*-]\s+/, '• ');
    // Strip bold **text** and __text__
    cleaned = cleaned.replace(/\*\*([^*]+)\*\*/g, '$1');
    cleaned = cleaned.replace(/__([^_]+)__/g, '$1');
    // Strip italic *text* (safe against emails)
    cleaned = cleaned.replace(/(^|[\s([{"'—–-])\*([^*\n]+)\*(?=[\s.,!?;:)\]}"'—–-]|$)/g, '$1$2');
    // Remove any remaining stray double or single asterisks used for emphasis
    cleaned = cleaned.replace(/\*\*/g, '').replace(/\*/g, '');

    formattedLines.push(cleaned);
  }

  return formattedLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * Splits text into safe chunks under Meta's character limit (2000 for Messenger, 1000 for IG DM)
 */
async function sendSplitMessages(recipientPsid, token, fullText, maxChunk = 1900) {
  const MAX_CHUNK = maxChunk;
  const cleanFullText = formatForMessenger(fullText);
  if (!cleanFullText) return;

  if (cleanFullText.length <= MAX_CHUNK) {
    await axios.post(
      `https://graph.facebook.com/${GRAPH_API_VERSION}/me/messages?access_token=${token}`,
      {
        recipient: { id: recipientPsid },
        message: { text: cleanFullText }
      },
      { timeout: 8000 }
    );
    return;
  }

  // Split on double newlines or sentences
  const paragraphs = cleanFullText.split('\n\n');
  let currentChunk = '';

  for (const para of paragraphs) {
    if ((currentChunk + '\n\n' + para).length > MAX_CHUNK) {
      if (currentChunk.trim()) {
        await axios.post(
          `https://graph.facebook.com/${GRAPH_API_VERSION}/me/messages?access_token=${token}`,
          {
            recipient: { id: recipientPsid },
            message: { text: currentChunk.trim() }
          },
          { timeout: 8000 }
        );
      }
      currentChunk = para;
    } else {
      currentChunk = currentChunk ? (currentChunk + '\n\n' + para) : para;
    }
  }

  if (currentChunk.trim()) {
    await axios.post(
      `https://graph.facebook.com/${GRAPH_API_VERSION}/me/messages?access_token=${token}`,
      {
        recipient: { id: recipientPsid },
        message: { text: currentChunk.trim() }
      },
      { timeout: 8000 }
    );
  }
}
