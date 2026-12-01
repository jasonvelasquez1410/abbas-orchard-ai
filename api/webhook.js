const axios = require('axios');
const { generateAIResponse } = require('../ai-agent');
const { dispatchLead } = require('./_dispatcher');

// In-memory conversation session history per Facebook sender PSID (warm lambda cache)
const messengerSessions = new Map();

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
    const body = req.body;

    if (body && body.object === 'page') {
      const pageAccessToken = process.env.META_PAGE_ACCESS_TOKEN || 'EAAaF7RUQZBu8BTOKzpgGxgfIZAbeZCkfIaOo4MpBu65ZAiwhqXNYS9PanwZCiDwzu609kfCc30g1eALyd4P8GMYGYyW3DekLFykIw0GoLZBV71DRasuETi60mdKVnf0rB8sYQLHIhK12KKaYWfLd10b8o5HMuK4MS0GXYZC6eEcljpQnC9SqnoKe3gabXpHGiYLMsKvH0v3LDMdBcrICZATP';
      if (!pageAccessToken) {
        console.warn('⚠️ Meta webhook received message, but META_PAGE_ACCESS_TOKEN is not configured.');
        return res.status(200).send('EVENT_RECEIVED');
      }

      try {
        for (const entry of body.entry || []) {
          for (const webhookEvent of entry.messaging || []) {
            // Ignore echoes (messages sent by the page itself or Meta Business Suite automated greetings)
            if (webhookEvent.message?.is_echo) {
              console.log('ℹ️ Skipping echo message originating from the page itself.');
              continue;
            }

            const senderPsid = webhookEvent.sender?.id;
            if (!senderPsid) continue;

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

            console.log(`📩 [MESSENGER INCOMING] From PSID: ${senderPsid} | Message: "${incomingText}"`);

            try {
              // 1. Send 'mark_seen' and 'typing_on' indicators
              await sendGraphAction(senderPsid, pageAccessToken, 'mark_seen');
              await sendGraphAction(senderPsid, pageAccessToken, 'typing_on');

              // 2. Retrieve or initialize multi-turn conversation history
              if (!messengerSessions.has(senderPsid)) {
                messengerSessions.set(senderPsid, []);
              }
              const history = messengerSessions.get(senderPsid);

              // 3. Generate intelligent AI response via unified Montessori engine
              const aiResult = await generateAIResponse(incomingText, history, null);
              const replyText = aiResult.reply || "Welcome to The Abba's Orchard School! How may I assist your family with admissions across our 15+ campuses?";

              // 4. Update session memory (capped at 16 messages / 8 turns)
              history.push({ role: 'user', content: incomingText });
              history.push({ role: 'model', content: replyText });
              if (history.length > 16) history.splice(0, 2);

              // 5. Send message chunks safely (handling Meta 2,000 char limit)
              await sendSplitMessages(senderPsid, pageAccessToken, replyText);

              // 6. Dispatch lead notification if contact details or walkthrough booked
              if (aiResult.dispatch) {
                console.log('⚡ [LEAD CAPTURED VIA FACEBOOK MESSENGER]:', aiResult.dispatch);
                try {
                  await dispatchLead(aiResult.dispatch, 'facebook_messenger');
                } catch (dispErr) {
                  console.warn('Facebook lead dispatch warning:', dispErr.message);
                }
              }

            } catch (eventErr) {
              console.error('❌ Error processing Messenger event:', eventErr.response?.data || eventErr.message);
            } finally {
              await sendGraphAction(senderPsid, pageAccessToken, 'typing_off');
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
 * Splits text into safe chunks under Facebook's 2000 character limit
 */
async function sendSplitMessages(recipientPsid, token, fullText) {
  const MAX_CHUNK = 1900;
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
