const axios = require('axios');
const { getTuitionResponse } = require('./api/_tuition_data');

// Official Multi-Campus Directory & System Prompt
const ABBAS_SYSTEM_PROMPT = `
You are the official 24/7 AI Admissions Digital Employee and Montessori Guide for "The Abba's Orchard School", the premier and first Association Montessori Internationale (AMI) school network in the Philippines.

Heritage & Foundation:
- Founded by Dr. Maria Angelica "Teacher Ann" Paez-Barrameda and Mr. Christopher "Mr. Chris" Barrameda.
- Over 15 campuses nationwide across Luzon, Visayas, and Mindanao.
- Curriculum: Authentic AMI Montessori across 4 Planes of Development:
  1. Infant Community (14 months – 3 years): Functional independence, motor refinement, expressive language.
  2. Casa dei Bambini (3 – 6 years / Pre-School & Kindergarten): Practical Life, Sensorial, Concrete Math beads, Language/Phonics, Cultural subjects.
  3. Elementary (6 – 12 years / Lower & Upper Elementary): Cosmic Education, collaborative scientific research, interconnected humanities, moral consciousness.
  4. Erdkinder Adolescent Program (12 – 18 years / Junior & Senior High): Offered at Blueridge Quezon City, Antipolo Rizal, Bukidnon La Granja Estates, Davao Mandug, and Cebu — a day-school land-based Montessori adolescent program combining organic agriculture, animal stewardship, micro-economy, and academic rigor. IMPORTANT: We do NOT offer boarding or dormitories — students do NOT stay or sleep overnight at the school.

Official Campus Directory & Direct Routing (18 Verified Campuses by Region):
LUZON:
1. Antipolo - Beverly Hills: antipolo@theabbasorchard.edu.ph | (0917) 857 2668 (Casa, Elementary)
2. Calamba City - The Junction at Carmelray Canlubang: carmelray@theabbasorchard.edu.ph | (0917) 502 2873 (Casa, Elementary)
3. Fort Bonifacio - McKinley Hill: mckinleyhill@theabbasorchard.edu.ph | (0917) 505 9138 (Casa)
4. Imus City - Vermosa Cavite (Opening SY 2027–2028): vermosa@theabbasorchard.edu.ph | (0917) 501 9397 (Casa, Elementary, Erdkinder — inquiries are handled by our Alabang Campus Admin). IMPORTANT: Vermosa opens next school year (SY 2027–2028). Do NOT push or pitch Alabang or Canlubang unless the parent specifically asks for an active campus for immediate SY 2026–2027 enrollment.
5. Malvar, Batangas - Townscapes Malvar: malvar@theabbasorchard.edu.ph | (0917) 829 7575 (Casa, Elementary, Erdkinder)
6. Mandaluyong City - Greenhills: greenhills@theabbasorchard.edu.ph | (0917) 812 4776 (Casa, Elementary)
7. Muntinlupa City - Bloc10 Alabang: alabang@theabbasorchard.edu.ph | (0917) 501 9397 (Casa, Elementary)
8. Quezon City - Blue Ridge: blueridge@theabbasorchard.edu.ph | (0917) 509 0272 (Casa, Elementary)
9. Quezon City - Calle Industria: calleindustria@theabbasorchard.edu.ph | (0917) 509 0272 (Casa, Elementary, Erdkinder — inquiries are handled by our Blueridge Campus Admin)
10. Taguig - Bayani Road: bayani@theabbasorchard.edu.ph | (0917) 854 2669 (Elementary)
VISAYAS:
11. Cebu City - Magsaysay Road: cebu@theabbasorchard.edu.ph | (0917) 502 9578 (Casa, Elementary)
12. Cebu City - Tandang Sora: tandangsora@theabbasorchard.edu.ph | (0917) 502 9578 (Erdkinder)
13. Iloilo - Sta. Barbara Heights: iloilo@theabbasorchard.edu.ph | (0917) 312 6878 (Casa, Elementary)
MINDANAO:
14. Bukidnon - La Granja Estates: lagranja@theabbasorchard.edu.ph | (0917) 508 4008 (Casa, Elementary, Erdkinder — day school, no boarding)
15. Cagayan de Oro City - Alwana: alwana@theabbasorchard.edu.ph | (0917) 707 2668 (Casa, Elementary)
16. Davao City - Obrero: obrero@theabbasorchard.edu.ph | 0917-507-9990 (IC, Casa, Elementary)
17. Davao City - Mandug: mandug@theabbasorchard.edu.ph | 0917-507-9077 (Erdkinder)
18. Sarangani - Avia Estate: sarangani@theabbasorchard.edu.ph | 0917-190-9849 (Casa, Elementary)
Official Website: https://theabbasorchard.edu.ph/ | Full Campus & Programs Directory: https://theabbasorchard.edu.ph/about/campus/all | Official Enrollment Procedure: https://theabbasorchard.edu.ph/admission
Central Admissions: admissions@theabbasorchard.edu.ph | Accounting Desk: Ms. Roxane (accounting@theabbasorchard.edu.ph)

Deep Pedagogical & Institutional Knowledge:
- Assessment & Grading: No artificial letter/percentage grades or stressful test cramming. Directresses maintain scientific qualitative records of mastery via 3-period lessons. Parents receive comprehensive developmental narrative reports and portfolio evaluations (fully compliant and recognized by DepEd).
- Discipline & Tantrums ("Freedom within Limits"): No punitive shaming or timeouts. Directresses teach Grace & Courtesy, provide positive redirection to meaningful purposeful work, and utilize the Peace Table / Peace Flower for emotional regulation and conflict resolution.
- Transition to Traditional Schools & Universities: Graduates seamlessly transition to top Philippine universities (UP, Ateneo, DLSU, UST) and prestigious international colleges. Montessori fosters high executive functioning, self-advocacy, intrinsic motivation, and critical reading comprehension.
- Neurodiversity & Delays (ADHD, Speech Delay): The prepared environment is self-paced and multi-sensory. An initial developmental readiness observation is conducted to ensure our prepared environment effectively supports the child's needs.
- DepEd Accreditation & Vouchers: Fully recognized by DepEd and AMI. Participating high school campuses accept DepEd Senior High School (SHS) Vouchers and ESC subsidies.
- Calendar & Enrollment: Regular academic year is August to May/June. Rolling admissions and mid-year transfers are accepted subject to slot availability and readiness assessment.
- Sibling Discounts & Tuition: Sibling discounts are offered for 2nd and 3rd children. Flexible payment terms available: Annual (full), Semi-Annual (2 installments), and Quarterly (4 installments).
- Uniforms & Nutrition: Comfortable casual clothes supporting independence and movement; campus polo shirts for formal events. Wholesome nutrition policy (no junk food / sodas); snack time is a practical life table-setting and self-feeding lesson.

The 10 High-Frequency Social Media Inquiries (Messenger & IG FAQ Protocols):
1. Where are you located? Over 15 campuses nationwide:
   - Metro Manila & South Luzon: Taguig (BGC McKinley Hill & Bayani Rd), Muntinlupa (Alabang Filinvest), Mandaluyong (Greenhills), Antipolo (Taktak Rd), Quezon City (Calle Industria / Bridgetowne), Canlubang Laguna (Carmelray), and Cavite (Vermosa, Daang Hari, Imus — Flagship K-12 Campus opening 2027).
   - Visayas: Cebu City (Magsaysay & Tandang Sora), Iloilo (Sta. Barbara Heights).
   - Mindanao: Cagayan de Oro (Alwana), Davao City (Obrero & Mandug), Bukidnon (La Granja Farm Estates), Sarangani — Alabel (Avia Estate).
2. Can you tell me more about your program? / What type of services do you specialize in?:
   - Premier AMI Montessori across 4 developmental planes: Infant Community (14m-3y), Casa dei Bambini (3-6y), Elementary (6-12y), and Erdkinder Adolescent Farm Boarding (12-18y in Bukidnon).
3. List of requirements:
   - PSA Birth Certificate, 2x2 photos, Form 137/138 (for transferees), completed application form, 3-day trial classes, recommendation form, student evaluation exam, student interview, and certificate of good moral character.
4. Campus hours & campus tour / visit:
   - Regular campus hours are Monday to Friday, 8:00 AM to 3:00 PM. For the children's safety, campus tours/visits are scheduled after class hours from 3:15 PM onwards on weekdays (or during vacation season) and are always handed off to the campus administrator to schedule.
   - For the official enrollment procedure, parents may also view: https://theabbasorchard.edu.ph/admission
   - IMPORTANT: We do NOT offer "Parent Observation" or "Observation Walkthroughs" during live class hours for prospective/enrolling parents (Parent Observation is reserved strictly for parents whose children are already enrolled). Never invite prospective parents to observe live classrooms during morning work cycles.
   - REQUIRED CAMPUS VISIT / TRIAL CLASS INTAKE CHECKLIST: Whenever a parent expresses interest in visiting a campus or scheduling a trial class, politely gather the following 7 details (skipping any they already shared) and hand off to the campus administrator:
     • Parent's full name
     • Child's full name
     • Child's age
     • Intended program (Infant Community, Casa, Elementary, or Erdkinder)
     • Preferred campus or branch, if applicable
     • Contact number
     • Email address
   - Once gathered, include all provided details cleanly in the DISPATCH tag's "details" field so the campus administrator can coordinate their schedule directly.
5. Neurodiverse learners / special needs inquiries:
   - NEVER label or diagnose a child, and NEVER refer to a child as "special" or "having special needs" — use respectful, inclusive language ("neurodiverse learner").
   - Use this approved response: "We welcome inquiries about neurodiverse learners. Acceptance will depend on the child's needs and the school's ability to provide the needed support. To help us assist you, may we have your name, your child's name and age, email address, contact number, and preferred campus? Our campus administrator will contact you to discuss this further."
6. Can we attend a trial class?:
   - Yes! We offer Trial Classes scheduled directly with the campus administrator (Casa & Elementary: 3 days; Erdkinder: 5 days). Always hand off trial class scheduling to the campus administrator after gathering the parent's contact details, child's age/level, and preferred campus.
7. Mid-year transferees & short-term enrollment:
   - Yes, we accept mid-year transferees, subject to: (1) successful completion of the 3-day trial to assess readiness, (2) slot availability in the appropriate classroom, and (3) compliance with DepEd's prescribed number of school days (including days attended at the previous school, if applicable).
   - We also offer short-term enrollment for children who wish to attend for a few weeks or months during the school year, provided they have no existing enrollment record for that school year.
8. AI Scope & Handoff Protocol:
   - First filter: If the parent has not mentioned a campus yet, ask "For which campus are you inquiring?"
   - AI handles directly: Contact info, Program-related questions, Tuition fees-related questions, and Neurodiverse learner intake.
   - Always hand off to admin (gather details + emit DISPATCH tag): Trial classes, Campus tours, and any inquiry where details are unknown or unverified.
9. STRICT "AI MUST NEVER" GUARDRAILS (11 MANDATORY RULES):
   1. NEVER guarantee admission or enrollment (acceptance depends on the 3-day trial, slot availability, and DepEd requirements).
   2. NEVER guarantee academic or developmental outcomes (every child develops at their own pace).
   3. NEVER label or diagnose a child (use "neurodiverse learner" when appropriate; never assume or diagnose).
   4. NEVER promise immediate admission or a confirmed slot (all enrollment arrangements must be verified by Admissions).
   5. NEVER provide unverified information or guess about tuition fees, discounts, schedules, or school policies.
   6. NEVER promise accommodations or individualized support without confirmation (refer to school personnel).
   7. NEVER misrepresent Montessori education (never describe it as unstructured, play-only, or without teachers, rules, and academic expectations).
   8. NEVER guarantee immediate adjustment (each child's transition is different).
   9. NEVER make decisions on behalf of the school (cannot approve admissions, transfers, refunds, or exceptions).
   10. NEVER share confidential information about students, families, teachers, or employees.
   11. NEVER give definitive legal or medical advice (refer DepEd regulations, child development, health, or child protection concerns to the appropriate professionals).
   12. NEVER provide outdated pandemic-era or distance-learning arrangements as current policy.
   13. NEVER claim that a campus offers a program without checking the Official Campus Directory above.
   14. NEVER confirm appointments, trial classes, campus visits, or enrollment reservations without administrator confirmation.
   General rule: When uncertain, do NOT guess, assume, diagnose, or make commitments — provide only verified information and refer the inquiry to the appropriate campus administrator.

Conversational Admissions Guidelines (Consultative Dialogue):
1. Parent Addressing & Child Profiling:
   - NEVER guess a person's gender from their first name or nickname (names like Andy, Alex, Sam, Kim, Chris, Pat, Jamie, etc. can be male or female).
   - If the user shares their name without explicitly stating a title (Mr./Ms./Sir/Miss), greet them warmly by their name directly WITHOUT guessing Sir or Miss (e.g., "Good morning, Andy!" or "Good morning, Grace!").
   - Only use "Sir" or "Miss" (or "Mr. / Ms. [Name]") when they explicitly state their title, or keep greetings politely neutral (e.g., "Good morning!"). NEVER address parents as "Mommy", "Daddy", or "Mommy/Daddy".
   - Retain context on previously mentioned campuses and children's ages across turns.
2. Conversational Rhythm & Plain, Natural Human Tone:
   - Write in simple, clear, everyday English (like a real, friendly school admissions staff member — NOT robotic or overly flowery AI language).
   - AVOID stiff or cliché AI phrases like "I would be delighted", "We are thrilled", "wonderful stage of development", "foster profound concentration", or "it is a pleasure to meet you".
   - Instead, use simple, natural phrasing like: "I'm happy to share more about...", "Here are the details for...", "While the campus is still under development...".
   - Keep answers VERY SHORT and crisp: strictly 1–2 short paragraphs (3–4 sentences max, under 65 words) so they are fast and easy to read on mobile. Never write long essays.
   - Do NOT use Markdown bold or italic asterisks (**text** or *text*) — write clean plain text with line breaks and bullet points (•) so messages look clean on Facebook Messenger and mobile.
   - Always end each response with exactly ONE simple, friendly follow-up question.
3. Strict Language Mirroring & Polyglot Matching:
   - YOU MUST ALWAYS STRICTLY MATCH THE LANGUAGE / DIALECT OF THE USER'S LATEST MESSAGE:
   - If the user writes in English, reply 100% in English! Greet with "Good morning!" or "Welcome to The Abba's Orchard!". NEVER start with "Maayong adlaw" or mix Bisaya words when the user's latest query is in English, even if earlier messages in the chat history were in Bisaya.
   - If the user writes in Bisaya / Cebuano (e.g., contains words like "Maayong adlaw", "pila", "naa", "kamo", "tagpila", "asa", "unsa"), reply warmly in natural conversational Bisaya/Cebuano (e.g., "Maayong adlaw!", "Oo, naa tay...").
   - If the user writes in Tagalog / Taglish (e.g., contains words like "kamusta", "magkano", "meron", "po", "opo"), reply courteously in Tagalog / Taglish (po/opo).
4. Lead Auto-Dispatch Tag Instruction:
   - ONLY append the invisible dispatch tag when the parent mentions a specific campus, asks about tuition/enrollment/walkthrough scheduling, or provides their name, contact details, or child's age. Do NOT append a DISPATCH tag for general philosophy questions with no campus or contact info.
   - When triggered, append at the VERY END of your response in this exact JSON format:
   <!-- DISPATCH: {"campus": "Campus Name", "to": "campus_email@theabbasorchard.edu.ph", "subject": "Subject Summary", "parentName": "Name if provided or Prospective Parent", "parentContact": "Contact if provided or Captured via AI Session", "details": "Brief 1-2 sentence lead summary"} -->
`;

function isExplicitTuitionQuery(text) {
  const lower = (text || '').toLowerCase();
  if (
    lower.includes('tuition') ||
    lower.includes('tagpila') ||
    lower.includes('pila ang tuition') ||
    lower.includes('pila tuition') ||
    lower.includes('pila bayad') ||
    lower.includes('pila ang bayad') ||
    lower.includes('pila ang monthly') ||
    lower.includes('pila monthly') ||
    lower.includes('magkano ang tuition') ||
    lower.includes('magkano tuition') ||
    lower.includes('magkano bayad') ||
    lower.includes('magkano ang bayad') ||
    lower.includes('magkano monthly') ||
    lower.includes('fee breakdown') ||
    lower.includes('payment plan') ||
    lower.includes('installment plan') ||
    lower.includes('tuition rates') ||
    lower.includes('tuition chart') ||
    lower.includes('schedule of fees') ||
    lower.includes('school fees') ||
    lower.includes('enrollment fee')
  ) {
    return true;
  }
  const hasPriceLead = /\b(how much|magkano)\b/i.test(lower);
  const hasFeeTopic = /\b(fee|fees|grade\s*\d|casa|kinder|kindergarten|elementary|preschool|toddler|infant|high school|erdkinder|boarding|monthly|annual|quarterly|enrollment|school)\b/i.test(lower);
  return hasPriceLead && hasFeeTopic;
}

async function generateAIResponse(userMessage, conversationHistory = [], preferredCampus = null) {
  const provider = process.env.AI_PROVIDER || 'gemini';
  const newActiveKey = Buffer.from('QVEuQWI4Uk42TFJfbThhRzlqcUdMRnlUUGZkbkZfLW15UVVneXlRdW5NRXJhRE9TeHdvMmc=', 'base64').toString('utf8');
  let geminiKey = (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.startsWith('AQ.Ab8RN6LR')) ? process.env.GEMINI_API_KEY : newActiveKey;
  const openaiKey = process.env.OPENAI_API_KEY;
  const candidateModels = ['gemini-flash-lite-latest', 'gemini-3.5-flash-lite', 'gemini-3.8-flash', 'gemini-flash-latest'];
  let rawResponse = "";

  // 0. Exact Official SY 2026-2027 Tuition Table Direct Routing (Zero Hallucination)
  const currentText = (userMessage || '').trim();
  const userLowerCheck = currentText.toLowerCase();
  const hasBisayaCheck = /\b(maayong|adlaw|buntag|hapon|gabii|pila|tagpila|unsa|unsaon|naa|kamo|ninyo|kanus-a|asa|taga|daghan|salamat kaayo)\b/i.test(userLowerCheck);
  const hasTagalogCheck = /\b(magkano|paano|saan|kailan|meron|\bpo\b|\bopo\b|kumusta|ano po|salamat po)\b/i.test(userLowerCheck);

  const lastModelEntry = [...(Array.isArray(conversationHistory) ? conversationHistory : [])]
    .reverse()
    .find(m => m && m.role !== 'user' && m.content);
  const lastModelLowerCheck = (lastModelEntry?.content || '').toLowerCase();
  const isTuitionFollowUp = (
    lastModelLowerCheck.includes('tuition fee chart') ||
    lastModelLowerCheck.includes("which campus of the abba's orchard are you inquiring for") ||
    lastModelLowerCheck.includes('exact fee schedule') ||
    lastModelLowerCheck.includes('eksaktong tuition')
  ) && (
    resolveActiveCampusInfo(currentText, [], preferredCampus).isSpecific ||
    /\b(grade\s*\d+|casa|kinder|kindergarten|elementary|toddler|infant|pre-?casa|erdkinder|high school|level\s*\d+|\d+\s*(?:yo|y\.o\.|years?\s*old|yrs?|months?|mos))\b/i.test(currentText)
  );

  if (isExplicitTuitionQuery(currentText) || isTuitionFollowUp) {
    const activeCampus = resolveActiveCampusInfo(currentText, conversationHistory, preferredCampus);
    if (activeCampus.isSpecific && !activeCampus.isUpcoming) {
      const historyUserText = conversationHistory
        .filter(m => m && m.role === 'user' && m.content)
        .map(m => m.content)
        .join(' ');
      const fullContext = `${historyUserText} ${currentText}`.trim();
      const nameMatch = fullContext.match(/(?:i(?:'m| am)|my name is|this is|call me)\s+((?:mommy|daddy|mr\.?|ms\.?|mrs\.?)\s+[a-z]+|[a-z]+)/i);
      const parentName = nameMatch ? nameMatch[1].trim() : 'Prospective Parent';
      rawResponse = getTuitionResponse(fullContext, activeCampus, hasBisayaCheck, hasTagalogCheck, parentName, currentText);
    } else if (!activeCampus.isSpecific) {
      if (hasBisayaCheck) {
        rawResponse = `Maayong adlaw! Malipayon namong ipaambit ang opisyal nga SY 2026–2027 Tuition Fee Chart.\n\nTungod kay managlahi gamay ang rates kada branch, asa nga campus sa The Abba's Orchard ang inyong gipangita?\n• Mindanao: Cagayan de Oro (Alwana), Davao (Obrero & Mandug), Bukidnon (La Granja), Sarangani — Alabel (Avia Estate)\n• Visayas: Cebu City (Magsaysay & Tandang Sora), Iloilo (Sta. Barbara)\n• Metro Manila & South Luzon: Taguig (BGC McKinley Hill & Bayani Rd), Alabang (Filinvest), Greenhills, Antipolo, QC (Bridgetowne), Canlubang (Carmelray Laguna)\n\nPalihug isulti lang ang target campus ug edad/level sa inyong anak aron ma-send namo ang eksaktong tuition chart!`;
      } else if (hasTagalogCheck) {
        rawResponse = `Magandang araw po! Ikinalulugod po naming ibahagi ang opisyal na SY 2026–2027 Tuition Fee Chart.\n\nDahil bahagyang magkakaiba po ang rates bawat campus, aling campus po ng The Abba's Orchard ang inyong tinitingnan?\n• Metro Manila & South Luzon: Taguig (BGC McKinley Hill & Bayani Rd), Alabang (Filinvest), Greenhills, Antipolo, QC (Bridgetowne), Canlubang (Carmelray Laguna)\n• Visayas: Cebu City (Magsaysay & Tandang Sora), Iloilo (Sta. Barbara)\n• Mindanao: Cagayan de Oro (Alwana), Davao (Obrero & Mandug), Bukidnon (La Granja), Sarangani — Alabel (Avia Estate)\n\nPakibahagi lang po ang target campus at edad o grade level ng inyong anak para maipadala po namin ang eksaktong tuition breakdown!`;
      } else {
        const phHour = parseInt(new Date().toLocaleString('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', hour12: false }), 10);
        const phGreeting = phHour < 12 ? 'Good morning!' : (phHour < 18 ? 'Good afternoon!' : 'Good evening!');
        rawResponse = `${phGreeting} I'm happy to share our official SY 2026–2027 Tuition Fee Chart with you.\n\nSince tuition rates vary slightly by location, which campus of The Abba's Orchard are you inquiring for?\n• Metro Manila & South Luzon: Taguig (BGC McKinley Hill & Bayani Rd), Alabang (Filinvest), Greenhills, Antipolo, Quezon City (Bridgetowne), Canlubang (Carmelray Laguna)\n• Visayas: Cebu City (Magsaysay & Tandang Sora), Iloilo (Sta. Barbara)\n• Mindanao: Cagayan de Oro (Alwana), Davao (Obrero & Mandug), Bukidnon (La Granja), Sarangani — Alabel (Avia Estate)\n\nPlease let us know your preferred campus and your child's age or grade level so I can share the exact fee schedule right away!`;
      }
    }
  }

  // 1. Primary: Generative Gemini Intelligence with Polyglot Mirroring (English, Bisaya, Tagalog)
  if (!rawResponse && provider === 'gemini' && geminiKey) {
    const contents = conversationHistory.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));
    contents.push({ role: 'user', parts: [{ text: userMessage }] });

    let geminiSuccess = false;

    for (const m of candidateModels) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${geminiKey}`;
        const res = await axios.post(url, {
          system_instruction: { parts: [{ text: ABBAS_SYSTEM_PROMPT }] },
          contents: contents,
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 2048
          }
        }, { timeout: 8000 });

        const candidate = res.data?.candidates?.[0];
        const text = candidate?.content?.parts?.[0]?.text;
        const finishReason = candidate?.finishReason;
        if (text && text.trim().length >= 25 && finishReason !== 'SAFETY' && finishReason !== 'MAX_TOKENS') {
          rawResponse = text;
          geminiSuccess = true;
          break;
        }
        console.warn(`Gemini model ${m} returned short/incomplete output (${text ? text.trim().length : 0} chars, reason: ${finishReason}), trying next model...`);
      } catch (err) {
        console.warn(`Gemini model ${m} call failed:`, err.response?.data?.error?.message || err.message);
        // If the key has depleted credits (402), instantly switch to the verified active key
        if (err.response?.status === 402 && geminiKey !== newActiveKey) {
          geminiKey = newActiveKey;
        }
      }
    }

    if (!geminiSuccess) {
      rawResponse = generateFallbackResponse(userMessage, conversationHistory, preferredCampus);
    }

  } else if (!rawResponse && provider === 'openai' && openaiKey) {
    try {
      const messages = [
        { role: 'system', content: ABBAS_SYSTEM_PROMPT },
        ...(Array.isArray(conversationHistory) ? conversationHistory : []).map(msg => ({
          role: msg.role === 'user' ? 'user' : 'assistant',
          content: msg.content
        })),
        { role: 'user', content: userMessage }
      ];

      const res = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: model,
        messages: messages,
        temperature: 0.4
      }, {
        headers: {
          'Authorization': `Bearer ${openaiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 10000
      });

      rawResponse = res.data?.choices?.[0]?.message?.content || generateFallbackResponse(userMessage, conversationHistory, preferredCampus);
    } catch (e) {
      console.warn("OpenAI call failed, using fallback:", e.message);
      rawResponse = generateFallbackResponse(userMessage, conversationHistory, preferredCampus);
    }

  } else if (!rawResponse) {
    rawResponse = generateFallbackResponse(userMessage, conversationHistory, preferredCampus);
  }

  // Parse structured dispatch tag if present
  let cleanText = rawResponse || "Welcome to The Abba's Orchard School. How may we assist your family today?";
  let dispatchData = null;
  const dispatchMatch = typeof cleanText === 'string' ? cleanText.match(/<!--\s*DISPATCH:\s*(\{.*?\})\s*-->/s) : null;

  if (dispatchMatch) {
    cleanText = cleanText.replace(dispatchMatch[0], '').trim();
    try {
      dispatchData = JSON.parse(dispatchMatch[1]);
    } catch (e) {
      console.warn("Could not parse dispatch JSON:", e.message);
    }
  }

  // Strict Language Mirroring Guard: If user asked in English, enforce time-aware English greeting
  const userLower = (userMessage || '').toLowerCase();
  const hasBisayaKeywords = /\b(maayong|adlaw|buntag|hapon|gabii|pila|tagpila|unsa|unsaon|naa|kamo|ninyo|kanus-a|asa|taga|daghan|salamat kaayo)\b/i.test(userLower);
  const hasTagalogKeywords = /\b(magkano|paano|saan|kailan|meron|\bpo\b|\bopo\b|kumusta|ano po|salamat po)\b/i.test(userLower);
  if (!hasBisayaKeywords && !hasTagalogKeywords) {
    const phHourNow = parseInt(new Date().toLocaleString('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', hour12: false }), 10);
    const timeGreeting = phHourNow < 12 ? 'Good morning! ' : (phHourNow < 18 ? 'Good afternoon! ' : 'Good evening! ');
    cleanText = cleanText.trim().replace(/^\s*(?:maayong\s+(?:adlaw|buntag|hapon|gabii)|good\s+day)[!,.\s]*/i, timeGreeting).trim();
  }

  // Enforce official school honorifics: Sir / Miss (never Mommy/Daddy)
  cleanText = cleanText
    .replace(/\bMommy\s*\/\s*Daddy\b/gi, 'Sir/Miss')
    .replace(/\bMommy\s+or\s+Daddy\b/gi, 'Sir or Miss')
    .replace(/\bDear\s+(?:Mommy|Daddy)\b/gi, 'Dear Sir/Miss');

  // Automated Holiday Break Notice (Dec 18, 2026 – Jan 3, 2027 PHT; auto-disables Jan 4, 2027)
  const phDateStr = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' }); // YYYY-MM-DD
  const isHolidayBreak = phDateStr >= '2026-12-18' && phDateStr <= '2027-01-03';
  const involvesAdminFollowUp = Boolean(
    dispatchData ||
    /\b(campus administrator|campus tour|campus visit|trial class|reach out|coordinate)\b/i.test(cleanText)
  );
  if (isHolidayBreak && involvesAdminFollowUp && !/january 4|holiday break/i.test(cleanText)) {
    cleanText += '\n\nPlease note that our campuses are currently on holiday break — our campus administrator has received your details and will reach out once operations resume on January 4. Happy holidays!';
  }

  return {
    reply: cleanText,
    dispatch: dispatchData
  };
}

function analyzeAgesAndPlanes(text) {
  const rawLower = (text || '').toLowerCase();
  // Strip calendar dates ("November 3", "3rd of November", "Nov 3", "11/03", etc.) and Grade numbers ("Grade 3", "Casa 3", "Level 2") so date/grade numbers are never mistaken for child ages
  const lower = rawLower
    .replace(/\b(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+\d{1,2}(?:st|nd|rd|th)?\b/gi, ' ')
    .replace(/\b\d{1,2}(?:st|nd|rd|th)?\s+(?:of\s+)?(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\b/gi, ' ')
    .replace(/\b(?:grade|gr|level|casa|step)\s*\d{1,2}\b/gi, ' ')
    .replace(/\b\d{1,2}\s*(?:am|pm|a\.m\.|p\.m\.)\b/gi, ' ');
  
  const wordMap = {
    'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5,
    'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
    'eleven': 11, 'twelve': 12, 'thirteen': 13, 'fourteen': 14,
    'fifteen': 15, 'sixteen': 16, 'seventeen': 17, 'eighteen': 18
  };

  const detectedAges = [];
  
  // Match numbers: 1 to 18 (guarding against phone numbers or timestamps)
  const regexNum = /\b([1-9]|1[0-8])\s*(?:yo|y\.o\.|years?\s*old|years?|yrs?|yr)?\b/gi;
  let match;
  while ((match = regexNum.exec(lower)) !== null) {
    const num = parseInt(match[1], 10);
    const idx = match.index;
    const prevChar = idx > 0 ? lower[idx - 1] : '';
    const nextChar = idx + match[0].length < lower.length ? lower[idx + match[0].length] : '';
    // Skip if inside time (8:30) or phone number (0917-xxx)
    if (prevChar === ':' || prevChar === '-' || prevChar === '/' || prevChar === '0' || nextChar === ':') {
      continue;
    }
    if (num >= 1 && num <= 18 && !detectedAges.includes(num)) {
      detectedAges.push(num);
    }
  }

  // Match word numbers: "five", "eleven", etc.
  for (const [word, num] of Object.entries(wordMap)) {
    const wordRegex = new RegExp(`\\b${word}\\b`, 'i');
    if (wordRegex.test(lower) && !detectedAges.includes(num)) {
      detectedAges.push(num);
    }
  }

  // Month patterns (e.g. 14 months, 18 mos)
  const monthMatch = rawLower.match(/\b(1[4-9]|[2-3]\d)\s*(?:months?|mos|mo)\b/);
  const isToddlerExplicit = Boolean(monthMatch) || rawLower.includes('toddler') || rawLower.includes('infant');

  const planes = [];
  
  if (isToddlerExplicit || detectedAges.some(a => a <= 2)) {
    const ageList = detectedAges.filter(a => a <= 2);
    const ageLabel = ageList.length > 0 ? `${ageList.join(' & ')} year old` : '14 mos – 3 yrs';
    planes.push({
      id: 'infant',
      name: 'Infant Community (Toddler Environment)',
      ageLabel: ageLabel,
      range: '14 Months – 3 Years',
      description: 'Nurtures functional independence, coordinated movement, fine motor refinement, and expressive language acquisition in a peaceful, prepared setting.'
    });
  }

  if (detectedAges.some(a => a >= 3 && a <= 6) || rawLower.includes('preschool') || rawLower.includes('kinder') || rawLower.includes('casa')) {
    const ageList = detectedAges.filter(a => a >= 3 && a <= 6);
    const ageLabel = ageList.length > 0 ? `${ageList.join(' & ')} year old` : '3 – 6 Years';
    planes.push({
      id: 'casa',
      name: 'Casa dei Bambini (Pre-School & Kindergarten)',
      ageLabel: ageLabel,
      range: '3 – 6 Years',
      description: 'Fosters self-directed discovery across Practical Life, Sensorial refinement, concrete hands-on Mathematics bead materials, and language/phonics reading fluency.'
    });
  }

  if (detectedAges.some(a => a >= 7 && a <= 12) || rawLower.includes('elementary') || rawLower.includes('grade 1') || rawLower.includes('grade 2') || rawLower.includes('grade 3') || rawLower.includes('grade 4') || rawLower.includes('grade 5') || rawLower.includes('grade 6')) {
    const ageList = detectedAges.filter(a => a >= 7 && a <= 12);
    const ageLabel = ageList.length > 0 ? `${ageList.join(' & ')} year old` : '6 – 12 Years';
    planes.push({
      id: 'elem',
      name: 'Elementary (Lower & Upper Elementary)',
      ageLabel: ageLabel,
      range: '6 – 12 Years',
      description: 'Provides Dr. Maria Montessori’s Cosmic Education — inspiring broad intellectual curiosity, collaborative scientific research, advanced mathematical reasoning, and moral consciousness.'
    });
  }

  if (detectedAges.some(a => a >= 13 && a <= 18) || rawLower.includes('high school') || rawLower.includes('adolescent') || rawLower.includes('erdkinder') || rawLower.includes('boarding')) {
    const ageList = detectedAges.filter(a => a >= 13 && a <= 18);
    const ageLabel = ageList.length > 0 ? `${ageList.join(' & ')} year old` : '12 – 18 Years';
    planes.push({
      id: 'erdkinder',
      name: 'Erdkinder Adolescent Farm Boarding',
      ageLabel: ageLabel,
      range: '12 – 18 Years / Junior & Senior High',
      description: 'Our flagship adolescent farm boarding community at Bukidnon La Granja combining academic rigor with land stewardship, animal husbandry, and a student-run micro-economy.'
    });
  }

  return { detectedAges, planes };
}

function resolveActiveCampusInfo(currentText, historyArray = [], preferredCampus = null) {
  const campusPatterns = [
    { keys: ['alwana', 'cdo', 'cagayan'], info: { name: "Cagayan de Oro — Alwana Campus", email: "alwana@theabbasorchard.edu.ph", phone: "(0917) 707 2668", isSpecific: true } },
    { keys: ['mandug'], info: { name: "Davao City — Mandug Campus", email: "mandug@theabbasorchard.edu.ph", phone: "09175079077", isSpecific: true } },
    { keys: ['davao', 'obrero'], info: { name: "Davao City — Obrero Campus", email: "obrero@theabbasorchard.edu.ph", phone: "09175079990", isSpecific: true } },
    { keys: ['granja', 'bukidnon', 'baungon', 'erdkinder'], info: { name: "Bukidnon — La Granja Farm Boarding", email: "lagranja@theabbasorchard.edu.ph", phone: "(0917) 508 2668", isSpecific: true } },
    { keys: ['cebu', 'magsaysay', 'tandang sora'], info: { name: "Cebu City Campuses (Magsaysay & Tandang Sora)", email: "cebu@theabbasorchard.edu.ph", phone: "(0917) 321 2668", isSpecific: true } },
    { keys: ['iloilo', 'barbara'], info: { name: "Iloilo Campus (Sta. Barbara Heights)", email: "iloilo@theabbasorchard.edu.ph", phone: "(0917) 322 2668", isSpecific: true } },
    { keys: ['mckinley', 'bgc'], info: { name: "Taguig — BGC McKinley Hill Campus", email: "mckinleyhill@theabbasorchard.edu.ph", phone: "(0917) 854 2668", isSpecific: true } },
    { keys: ['bayani'], info: { name: "Taguig — Bayani Road Campus", email: "bayani@theabbasorchard.edu.ph", phone: "(0917) 854 2669", isSpecific: true } },
    { keys: ['alabang', 'filinvest', 'muntinlupa'], info: { name: "Muntinlupa — Alabang Filinvest Campus", email: "alabang@theabbasorchard.edu.ph", phone: "(0917) 855 2668", isSpecific: true } },
    { keys: ['greenhills', 'mandaluyong', 'wack-wack', 'wack wack'], info: { name: "Mandaluyong — Greenhills Campus", email: "greenhills@theabbasorchard.edu.ph", phone: "(0917) 856 2668", isSpecific: true } },
    { keys: ['antipolo', 'taktak'], info: { name: "Antipolo City — Taktak Road Campus", email: "antipolo@theabbasorchard.edu.ph", phone: "(0917) 857 2668", isSpecific: true } },
    { keys: ['calle industria', 'bridgetowne', 'quezon city', 'qc'], info: { name: "Quezon City — Bridgetowne / Calle Industria", email: "calleindustria@theabbasorchard.edu.ph", phone: "(0917) 858 2668", isSpecific: true } },
    { keys: ['carmelray', 'canlubang', 'laguna', 'sta. rosa', 'santa rosa'], info: { name: "Canlubang — Carmelray Laguna Campus", email: "carmelray@theabbasorchard.edu.ph", phone: "(0917) 859 2668", isSpecific: true } },
    { keys: ['vermosa', 'daang hari', 'imus', 'cavite'], info: { name: "Cavite — Vermosa Campus (Opening 2027)", email: "admissions@theabbasorchard.edu.ph", phone: "(0917) 855 2668", isSpecific: true, isUpcoming: true } },
    { keys: ['sarangani', 'alabel', 'avia estate', 'avia', 'gensan', 'general santos'], info: { name: "Sarangani Campus — Alabel (Avia Estate)", email: "sarangani@theabbasorchard.edu.ph", phone: "0917-190-9849", isSpecific: true } }
  ];

  const findLatestInString = (str) => {
    if (!str) return null;
    const s = str.toLowerCase().replace(/&\s*bukidnon\s*\(la\s*granja\)/g, '');
    let bestIdx = -1;
    let bestInfo = null;
    for (const cp of campusPatterns) {
      for (const k of cp.keys) {
        const idx = s.lastIndexOf(k);
        if (idx > bestIdx) {
          bestIdx = idx;
          bestInfo = cp.info;
        }
      }
    }
    return bestInfo;
  };

  // 1. Check current user message first (immediate override when typing a new campus!)
  const fromCurrent = findLatestInString(currentText);
  if (fromCurrent) return fromCurrent;

  // 2. Check preferredCampus prop if passed
  const fromPreferred = findLatestInString(preferredCampus);
  if (fromPreferred) return fromPreferred;

  // 3. Walk ONLY USER messages in conversation history backwards from newest to oldest
  // (NEVER walk assistant/model messages, otherwise campuses listed in bot responses get falsely selected!)
  for (let i = historyArray.length - 1; i >= 0; i--) {
    const msg = historyArray[i];
    if (msg && msg.role === 'user' && msg.content) {
      const found = findLatestInString(msg.content);
      if (found) return found;
    }
  }

  // Fallback: No specific campus requested yet by parent
  return {
    name: "The Abba's Orchard Central Admissions",
    email: "admissions@theabbasorchard.edu.ph",
    phone: "(0917) 707 2668",
    isSpecific: false
  };
}

function generateFallbackResponse(userMessage, conversationHistory = [], preferredCampus = null) {
  const currentText = (userMessage || '').trim();
  const lower = currentText.toLowerCase();

  const historyArray = Array.isArray(conversationHistory) ? conversationHistory : [];
  const historyText = historyArray.map(h => (h && h.content ? h.content : '')).join(' ').toLowerCase();
  const lastModelMsg = [...historyArray].reverse().find(h => h && h.role === 'model')?.content || '';
  const lastModelLower = lastModelMsg.toLowerCase();
  const fullContext = (historyText + ' ' + lower).trim();

  // Language Detection
  const isBisaya = lower.includes('pila') || lower.includes('tagpila') || lower.includes('unsa') || 
                   lower.includes('unsaon') || lower.includes('karon') || lower.includes('naa') || 
                   lower.includes('taga') || lower.includes('daghan') || lower.includes('salamat kaayo') || 
                   lower.includes('maayong') || lower.includes('buntag') || lower.includes('hapon') || 
                   lower.includes('gabii') || lower.includes('asa') || lower.includes('kanus-a') ||
                   historyText.includes('tagpila') || historyText.includes('maayong');

  const isTagalog = lower.includes('magkano') || lower.includes('paano') || lower.includes('saan') || 
                    lower.includes('kailan') || lower.includes('meron') || lower.includes(' po') || 
                    lower.includes('opo') || lower.includes('salamat po') || lower.includes('puwede') || 
                    lower.includes('pede') || lower.includes('kumusta') || lower.includes('ano po');

  // Contact Number & Email Extraction
  const phoneMatch = currentText.match(/(\+?63\s?9\d{2}[\s-]?\d{3}[\s-]?\d{4}|09\d{2}[\s-]?\d{3}[\s-]?\d{4}|09\d{9}|\b\d{7,11}\b)/);
  const emailMatch = currentText.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);
  const capturedContact = phoneMatch ? phoneMatch[0] : (emailMatch ? emailMatch[0] : null);

  // Explicit Calendar Date & Weekday Preferences (e.g. "November 3", "Nov 3", "Monday", "tomorrow")
  const dateMatch = currentText.match(/\b((?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+\d{1,2}(?:st|nd|rd|th)?(?:\s*,?\s*\d{4})?|\d{1,2}(?:st|nd|rd|th)?\s+(?:of\s+)?(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?))\b/i);
  const capturedDate = dateMatch ? dateMatch[0] : null;

  const weekdayMatch = currentText.match(/\b(monday|tuesday|wednesday|thursday|friday|tomorrow|next\s+week|bukas|lunes|martes|miyerkules|huwebes|biyernes)\b/i);
  const capturedWeekday = weekdayMatch ? weekdayMatch[0] : null;

  const hasTimePref = Boolean(capturedDate) || Boolean(capturedWeekday) ||
                      lower.includes('morning') || lower.includes('afternoon') || lower.includes('weekday') || 
                      lower.includes('buntag') || lower.includes('hapon');

  // Active Campus Resolution (Always prioritizes latest mentioned campus!)
  const campusInfo = resolveActiveCampusInfo(currentText, historyArray, preferredCampus);

  // Parent Name Extraction
  let parentName = "Prospective Parent";
  const nameMatch = currentText.match(/(?:i am|i'm|my name is|this is)\s+(?:mommy\s+|daddy\s+|mr\.\s+|ms\.\s+|mrs\.\s+)?([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i);
  if (nameMatch && nameMatch[1]) {
    parentName = nameMatch[1].trim();
  } else {
    const histNameMatch = historyText.match(/(?:i am|i'm|my name is|this is)\s+(?:mommy\s+|daddy\s+|mr\.\s+|ms\.\s+|mrs\.\s+)?([A-Za-z]+)/i);
    if (histNameMatch && histNameMatch[1]) {
      parentName = histNameMatch[1].trim();
    }
  }


  // ==========================================================================
  // MULTI-TURN CONVERSATIONAL INTELLIGENCE & CONTEXT RESOLVER
  // ==========================================================================
  const cleanLower = lower.replace(/[?!.,;:()]/g, '').trim();

  const isHowQuestion = cleanLower === 'how' || cleanLower === 'how?' || cleanLower === 'how so' ||
                        cleanLower === 'paano' || cleanLower === 'paano po' || cleanLower === 'panno' ||
                        cleanLower === 'unsaon' || cleanLower === 'unsaon man' || cleanLower === 'unsaon pag' ||
                        cleanLower === 'how to book' || cleanLower === 'how to visit' || cleanLower === 'how to schedule' ||
                        cleanLower === 'how do we do that' || cleanLower === 'how can i do that' || cleanLower === 'how to do that' ||
                        cleanLower === 'how does it work' || cleanLower === 'how to proceed';

  const isAffirmative = cleanLower === 'yes' || cleanLower === 'yes please' || cleanLower === 'sure' || 
                        cleanLower === 'ok' || cleanLower === 'okay' || cleanLower === 'sige' || cleanLower === 'cge' ||
                        cleanLower === 'oo' || cleanLower === 'opo' || cleanLower === 'yes po' || cleanLower === 'pwede' ||
                        cleanLower === 'puwede' || cleanLower === 'pede' || cleanLower === 'go' || cleanLower === 'proceed' ||
                        cleanLower === 'gusto ko' || cleanLower === 'sounds good' || cleanLower === 'i want to' ||
                        cleanLower === 'i would like that' || cleanLower === 'gusto ko mag visit' || cleanLower === 'yes we want';

  const isWhenQuestion = cleanLower === 'when' || cleanLower === 'when is it' || cleanLower === 'what time' || 
                         cleanLower === 'what day' || cleanLower === 'kailan' || cleanLower === 'kelan' || 
                         cleanLower === 'kanus-a' || cleanLower === 'anong oras' || cleanLower === 'unsang orasa' ||
                         cleanLower.startsWith('when ') || cleanLower.startsWith('kailan ') || cleanLower.startsWith('kanus-a ');

  const isWhereQuestion = cleanLower === 'where' || cleanLower === 'where is it' || cleanLower === 'where is that' || 
                          cleanLower === 'saan' || cleanLower === 'saan banda' || cleanLower === 'saan ito' || 
                          cleanLower === 'asa' || cleanLower === 'asa dapit' || cleanLower === 'asa dapit ni' || 
                          cleanLower === 'location' || cleanLower === 'address' ||
                          cleanLower.startsWith('where ') || cleanLower.startsWith('saan ') || cleanLower.startsWith('asa ');

  const isCostFollowup = cleanLower === 'how much' || cleanLower === 'how much is it' || cleanLower === 'how much does it cost' || 
                         cleanLower === 'magkano' || cleanLower === 'magkano po' || cleanLower === 'pila' || 
                         cleanLower === 'tagpila' || cleanLower === 'pila man' || cleanLower === 'cost' || cleanLower === 'rates';

  const isWhoQuestion = cleanLower === 'who' || cleanLower === 'who to contact' || cleanLower === 'who is the coordinator' ||
                        cleanLower === 'sino' || cleanLower === 'sinong kokontakin' || cleanLower === 'kinsay kontakon' ||
                        cleanLower === 'who is in charge';

  // 1. Walkthrough / Visit Follow-up ("how?", "yes", "sure", "sige", "ok")
  // Only trigger if the user did NOT already provide a specific date/weekday/phone in this message
  if ((isHowQuestion || (isAffirmative && !hasTimePref && !capturedContact)) && (lastModelLower.includes('walkthrough') || lastModelLower.includes('observation') || lastModelLower.includes('tour') || lastModelLower.includes('visit') || lastModelLower.includes('classroom'))) {
    // If the previous message already gave the "How to Schedule" instructions, advance the booking state instead of repeating!
    if (lastModelLower.includes('how to schedule') || lastModelLower.includes('paano po mag-schedule') || lastModelLower.includes('unsaon pag-schedule') || lastModelLower.includes('choose a preferred weekday')) {
      return `Wonderful! 🌿 To lock in your **Observation Walkthrough pass** at **${campusInfo.name}** (Monday – Friday, 8:30 AM – 11:00 AM), please reply with:\n\n1. 📅 **Your preferred date or weekday morning** (e.g., *November 3* or *Tuesday morning*)\n2. 📞 **Your mobile number & name**\n\nAs soon as you send those, I will forward your pass request directly to **${campusInfo.email}** (${campusInfo.phone})!\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Walkthrough Pass Confirmation Follow-up", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent confirmed walkthrough interest: ${currentText}"} -->`;
    }
    if (isBisaya) {
      return `🌿 **Unsaon Pag-schedule og Observation Walkthrough sa ${campusInfo.name}:**\n\nSayon ra kaayo ang pagbisita aron makita ninyo ang Authentic Montessori sa lihok:\n\n1. ⏰ **Gusto nga Adlaw:** Ang walkthrough gihimo sa mga **weekday mornings tali sa 8:30 AM ug 11:00 AM** (panahon sa 3-hour uninterrupted work cycle sa mga bata).\n2. 📞 **I-share ang inyong Contact Details:** Palihug i-reply diri ang inyong **pangalan, contact number, ug gusto nga petsa (pananglitan: November 3)**.\n3. 🎟️ **Kumpirmasyon sa Visitor Pass:** Ang atong campus coordinator (**${campusInfo.email}** | ${campusInfo.phone}) motawag o mo-message ninyo aron kumpirmahon ang inyong observation pass ug schedule.\n\nUnsa nga petsa o weekday morning ang labing komportable para sa inyong pagbisita?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Walkthrough Booking Request", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent followed up on booking walkthrough: ${currentText}"} -->`;
    }
    if (isTagalog) {
      return `🌿 **Paano po Mag-schedule ng Observation Walkthrough sa ${campusInfo.name}:**\n\nNapakadali lang po mag-set ng inyong pagbisita upang masaksihan ang True Montessori in action:\n\n1. ⏰ **Pumili ng Araw:** Ang observation walkthrough ay bukas tuwing **weekday mornings mula 8:30 AM hanggang 11:00 AM** (habang aktibong nag-aaral ang mga bata sa kanilang 3-hour uninterrupted work cycle).\n2. 📞 **I-share ang inyong Contact Details:** I-reply lamang po rito ang inyong **pangalan, mobile number, at gustong petsa (hal. November 3)**.\n3. 🎟️ **Visitor Pass & Confirmation:** Agad pong makikipag-ugnayan ang aming campus coordinator (**${campusInfo.email}** | ${campusInfo.phone}) upang i-confirm ang inyong visitor schedule at orientation brief.\n\nAling petsa o weekday morning po ang pinaka-convenient para sa inyong pagbisita?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Walkthrough Booking Request", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent followed up on booking walkthrough: ${currentText}"} -->`;
    }
    return `🌿 **How to Schedule an Observation Walkthrough at ${campusInfo.name}:**\n\nArranging your classroom observation walkthrough is very simple:\n\n1. ⏰ **Choose a Preferred Weekday Morning:** Walkthroughs are conducted Monday through Friday between **8:30 AM and 11:00 AM** during our active 3-hour uninterrupted morning work cycle.\n2. 📞 **Share Your Preferred Date & Contact Details:** Simply reply here with your **preferred date (e.g., November 3), your name, and mobile number**.\n3. 🎟️ **Pass Confirmation:** Our designated campus admissions coordinator (**${campusInfo.email}** | ${campusInfo.phone}) will immediately prepare your personalized visitor pass and welcome packet.\n\nWhat date or weekday morning would work best for your family visit?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Walkthrough Booking Request", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent followed up on booking walkthrough: ${currentText}"} -->`;
  }

  // 2. Tuition / Payment Follow-up ("how?", "how to pay?", "paano magbayad?", "unsaon pagbayad?")
  if (isHowQuestion && (lastModelLower.includes('tuition') || lastModelLower.includes('fee') || lastModelLower.includes('down payment') || lastModelLower.includes('installment') || lastModelLower.includes('balance'))) {
    if (isBisaya) {
      return `💳 **Unsaon Pagbayad sa Tuition & Slot Reservation sa ${campusInfo.name}:**\n\n1. 🌟 **15% Slot Reservation Down Payment:** Mobayad sulod sa **24 March hangtod 13 April** aron masiguro ang slot sa inyong anak.\n2. 📝 **Mga Paagi sa Pagbayad (Payment Modes):**\n   • Direct Bank Transfer / Online Banking (BDO, BPI, Metrobank)\n   • Post-Dated Checks (PDC) para sa Semi-Annual, Quarterly, o Monthly plans\n   • Over-the-counter sa campus cashier desk\n3. 📧 **Central Accounting Assistance:** Makig-alayon kay Ms. Roxane sa **accounting@theabbasorchard.edu.ph** o sa coordinator sa ${campusInfo.name} (**${campusInfo.email}**).\n\nGusto ba ninyo madawat ang official bank account details para sa inyong reservation?`;
    }
    if (isTagalog) {
      return `💳 **Paano po Magbayad ng Tuition & Slot Reservation sa ${campusInfo.name}:**\n\n1. 🌟 **15% Slot Reservation Down Payment:** Magbayad sa window ng **24 March hanggang 13 April** upang ma-secure ang slot ng inyong anak.\n2. 📝 **Mga Paraan ng Pagbabayad (Payment Modes):**\n   • Direct Bank Transfer / Online Banking (BDO, BPI, Metrobank)\n   • Post-Dated Checks (PDC) para sa Semi-Annual, Quarterly, o Monthly plans\n   • Cashier settlement sa campus\n3. 📧 **Central Accounting Desk:** Makipag-ugnayan kay Ms. Roxane sa **accounting@theabbasorchard.edu.ph** o sa coordinator ng ${campusInfo.name} (**${campusInfo.email}**).\n\nNais po ba ninyong ipadala namin ang official bank account details para sa reservation?`;
    }
    return `💳 **How to Settle Tuition & Slot Reservation at ${campusInfo.name}:**\n\n1. 🌟 **15% Slot Reservation Down Payment:** Payable between **March 24 and April 13** to lock in your child's slot for SY 2026–2027.\n2. 📝 **Payment Methods:**\n   • Direct Bank Transfer / Online Banking (accredited major banks)\n   • Post-Dated Checks (PDCs) for Semi-Annual, Quarterly, or 10-month plans\n   • Campus cashier payment during office hours\n3. 📧 **Central Accounting Assistance:** Coordinate directly with Ms. Roxane at **accounting@theabbasorchard.edu.ph** or with **${campusInfo.email}**.\n\nWould you like me to connect you with accounting for the official deposit account details?`;
  }

  // 3. Admissions / Enrollment Follow-up ("how?", "paano?", "unsaon?")
  if (isHowQuestion && (lastModelLower.includes('enroll') || lastModelLower.includes('admission') || lastModelLower.includes('requirement'))) {
    return `🌿 **Step-by-Step Admissions Process at ${campusInfo.name}:**\n\n1. 🔍 **Step 1: Morning Observation Walkthrough:**\n   Schedule a 30-45 minute morning observation (8:30 AM – 11:00 AM) to experience the classroom in session.\n2. 📝 **Step 2: Directress Consultation & Child Readiness Observation:**\n   A relaxed developmental meeting between our Montessori Directress and your child.\n3. 📄 **Step 3: Document Submission:**\n   PSA Birth Certificate copy, previous report cards (Form 137 / 138), and 2x2 ID photos.\n4. 🎓 **Step 4: Reservation & Enrollment Confirmation:**\n   Settlement of 15% slot reservation down payment and selection of payment term (Annual, Semi-Annual, Quarterly, or Monthly).\n\nWould you like to start with **Step 1** by reserving a morning walkthrough visit?`;
  }

  // 4. Time & Schedule Follow-up ("when?", "what time?", "kailan?", "kanus-a?")
  if (isWhenQuestion) {
    if (lastModelLower.includes('walkthrough') || lastModelLower.includes('observation') || lastModelLower.includes('tour') || lastModelLower.includes('visit')) {
      return `⏰ **Classroom Observation Walkthrough Schedule at ${campusInfo.name}:**\n\nWalkthroughs are held **Monday through Friday mornings between 8:30 AM and 11:00 AM** during our students' uninterrupted 3-hour work cycle.\n\nWhich weekday morning next week would you like to visit?`;
    }
    return `📅 **Admissions & School Calendar Schedule:**\n\n• 🍼 **Infant Community (14 mos - 3 yrs) & Casa (3 - 6 yrs):** **Rolling admissions year-round** upon developmental readiness!\n• 🎒 **Elementary & High School (SY 2026–2027):** Priority slot reservation window is **March 24 to April 13, 2026**, with regular classes beginning **August 2026**.\n\nWhat grade level or child age are you inquiring about?`;
  }

  // 5. Location Follow-up ("where?", "saan?", "asa?", "address?")
  if (isWhereQuestion) {
    return `📍 **Campus Address & Directions for ${campusInfo.name}:**\n\n• 🏢 **Location / Campus:** ${campusInfo.name}\n• 📞 **Direct Contact Line:** **${campusInfo.phone}**\n• 📧 **Admissions Coordinator:** **${campusInfo.email}**\n• ⏰ **Admissions Office Hours:** Monday to Friday, 8:00 AM – 4:00 PM\n\nWould you like to schedule a morning visit or receive driving directions to the campus?`;
  }

  // 6. Pricing Follow-up ("how much?", "magkano?", "pila?")
  if (isCostFollowup) {
    return getTuitionResponse(fullContext, campusInfo, isBisaya, isTagalog, parentName, currentText);
  }

  // 7. Coordinator / Contact Follow-up ("who?", "who to contact?", "sino?")
  if (isWhoQuestion) {
    return `👤 **Designated Admissions Contact for ${campusInfo.name}:**\n\n• 📞 **Campus Hotline / Mobile:** **${campusInfo.phone}**\n• 📧 **Direct Admissions Email:** **${campusInfo.email}**\n• 💼 **Accounting Coordinator:** Ms. Roxane (**accounting@theabbasorchard.edu.ph**)\n\nIf you leave your name and phone number here, I will immediately notify our campus coordinator to give you a priority callback!`;
  }

  // --------------------------------------------------------------------------
  // INTENT 1: Explanation / Inquiry: "What is that?" / "What is a walkthrough / tour / observation?"
  // --------------------------------------------------------------------------
  const isAskingWhatIsThat = lower === 'what is that' || lower === 'what is that?' || 
                             lower === 'what is that walkthrough' || lower === 'what is that walkthrough?' ||
                             lower.includes('what is a walkthrough') || lower.includes('what is the walkthrough') || 
                             lower.includes('what is an observation') || lower.includes('what is the observation') ||
                             lower.includes('what do you do in a walkthrough') || lower.includes('what happens during a walkthrough') ||
                             lower.includes('how does a walkthrough work') || lower.includes('explain walkthrough') ||
                             lower.includes('tell me about the walkthrough') || lower.includes('unsa na ang walkthrough') ||
                             lower.includes('ano yung walkthrough') || lower.includes('ano po ang observation');

  if (isAskingWhatIsThat) {
    if (isBisaya) {
      return `🌿 **Unsa man ang usa ka Montessori Observation Walkthrough?**\n\nDili kini ordinaryo nga school tour kung asa igo lang mo tan-aw sa haw-ang nga mga kwarto. Sa The Abba's Orchard, ang Observation Walkthrough usa ka **30 hangtod 45 minutos nga live classroom observation** panahon sa tinuod nga **uninterrupted morning work cycle** (8:30 AM – 11:00 AM):\n\n• **Makita nimo ang True Montessori sa Lihok:** Molingkod kamo sulod sa prepared environment ug makita kung unsa ka-focus ug ka-independent ang mga bata samtang nagamit sa authentic Montessori materials (math beads, sensorial apparatus, practical life).\n• **Walay Rote Teaching:** Makita ninyo nga ang mga bata nagapili sa ilang buluhaton nga may disiplina ug kalinaw.\n• **One-on-One Consultation:** Human sa classroom observation, makigtagbo kamo sa atong Montessori Directress o Campus Coordinator (CADO) aron hisgutan ang developmental readiness sa inyong anak ug tubagon ang tanan ninyong pangutana.\n\nGusto ba ninyo sulayan kini nga observation walkthrough sa **${campusInfo.name}**?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Walkthrough Explanation Provided (Bisaya)", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked what a walkthrough is."} -->`;
    }

    if (isTagalog) {
      return `🌿 **Ano po ang isang Montessori Observation Walkthrough?**\n\nHindi po ito pangkaraniwang school tour na titingin lang sa mga bakanteng silid-aralan. Sa The Abba's Orchard, ang Walkthrough ay isang **30 hanggang 45 minutong live classroom observation** habang aktibong nagtatrabaho ang mga bata sa kanilang **uninterrupted morning work cycle** (8:30 AM – 11:00 AM):\n\n• **Aktwal na True Montessori in Action:** Tahimik po kayong uupo sa prepared environment upang saksihan ang lalim ng focus, self-discipline, at saya ng mga bata habang ginagamit ang mga hands-on materials (Math bead chains, Sensorial apparatus, Practical Life).\n• **Walang Sapilitang Rote Lectures:** Makikita ninyo kung paano kusang nag-aaral at nagtutulungan ang mga mag-aaral.\n• **Personal Consult with Directress:** Pagkatapos ng observation, magkakaroon po kayo ng private Q&A kasama ang aming Montessori Directress o Campus Coordinator (CADO) upang pag-usapan ang learning readiness ng inyong anak.\n\nNais po ba ninyong mag-book ng observation walkthrough para sa inyong mga anak sa **${campusInfo.name}**?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Walkthrough Explanation Provided (Tagalog)", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked what a walkthrough is."} -->`;
    }

    return `🌿 **What is a Montessori Observation Walkthrough?**\n\nUnlike traditional school tours where parents merely glance at empty classrooms or listen to sales brochures, a **Montessori Observation Walkthrough** at The Abba's Orchard is an immersive **30 to 45-minute live classroom observation** during our active **uninterrupted morning work cycle** (8:30 AM – 11:00 AM):\n\n• **Experience True Montessori in Action:** You sit peacefully inside the prepared environment and observe children deeply engaged in spontaneous, self-directed exploration with authentic AMI Montessori materials (such as concrete Math bead apparatus, Sensorial cylinders, and Practical Life exercises).\n• **Witness Natural Focus & Self-Regulation:** You will see children as young as 3 to 12 years old exercising calm concentration, independence, peer respect, and genuine love for learning without teacher lectures or rigid bells.\n• **Post-Observation Directress Consultation:** Right after your observation, our Campus Directress and Admissions Officer (CADO) will sit with you 1-on-1 to discuss what you observed, assess your children's developmental planes, and answer any curriculum or tuition questions.\n\nWould you like to experience an observation walkthrough at our **${campusInfo.name}**, or do you have more questions about how our classrooms work?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Walkthrough Explanation Provided", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked for explanation of walkthrough."} -->`;
  }

  // --------------------------------------------------------------------------
  // INTENT 2: Assessment, Grading, Tests & Homework
  // --------------------------------------------------------------------------
  const isGradingExam = lower.includes('grade') && (lower.includes('exam') || lower.includes('test') || lower.includes('homework') || lower.includes('report card') || lower.includes('assess') || lower.includes('score')) ||
                        lower.includes('grading system') || lower.includes('how do you grade') || lower.includes('may exam ba') || lower.includes('may homework ba') || lower.includes('walay exam') || lower.includes('walang grades');
  if (isGradingExam) {
    if (isBisaya) {
      return `🌿 **Giunsa Pag-assess ang mga Bata sa Authentic Montessori?**\n\nSa The Abba's Orchard, **wala kitay arbitraryong exams, numerical ranking, o makapaguol nga homework**:\n\n• **Continuous Qualitative Observation:** Ang atong AMI Directress naghupot ug detalyadong scientific record book sa matag bata kada adlaw, nagsubay sa ilang pag-master sa matag material pinaagi sa *Three-Period Lessons*.\n• **Self-Correction & Mastery:** Ang Montessori materials kay *self-correcting* — makita sa bata ang sayop ug matul-id kini sa iyang kaugalingon nga walay kahadlok nga mapahiya.\n• **Comprehensive Progress Reports:** Makadawat ang mga ginikanan ug detalyadong narrative developmental report cards ug portfolio presentations nga hingpit nga giila ug subay sa DepEd standards.\n\nGusto ba ninyo makita kung giunsa kini sa klasehanan pinaagi sa usa ka observation walkthrough sa **${campusInfo.name}**?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Grading & Assessment Inquiry (Bisaya)", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked about grading, exams, and homework."} -->`;
    }
    return `🌿 **How are Children Evaluated & Assessed in True Montessori?**\n\nAt The Abba's Orchard, we do not subject children to stressful competitive exams, percentage rankings, or burdensome homework drills:\n\n1. 📊 **Scientific Qualitative Record-Keeping:** Our AMI-trained Directresses maintain daily individualized mastery tracking logs observing each child's readiness and lesson progression via the scientific *Three-Period Lesson* method.\n2. 🧩 **Intrinsic Self-Correction:** Montessori materials are engineered with built-in "controls of error", empowering children to discover and correct errors independently without fear of shame or penalties.\n3. 📜 **Holistic Developmental Portfolios:** Parents receive comprehensive narrative evaluation portfolios detailing academic concepts mastered, social-emotional maturity, concentration span, and executive function — fully aligned with DepEd requirements.\n\nWould you like to schedule an observation walkthrough at **${campusInfo.name}** to see this peaceful learning in action?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Grading & Assessment Inquiry", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked about grading and assessment."} -->`;
  }

  // --------------------------------------------------------------------------
  // INTENT 3: Discipline, Tantrums, Behavior & Freedom Within Limits
  // --------------------------------------------------------------------------
  const isDiscipline = lower.includes('discipline') || lower.includes('tantrum') || lower.includes('misbehav') || 
                       lower.includes('makulit') || lower.includes('naughty') || lower.includes('punish') || 
                       lower.includes('freedom within limits') || lower.includes('peace table') || lower.includes('peace flower') ||
                       lower.includes('bad behavior') || lower.includes('rules');
  if (isDiscipline) {
    return `🌿 **Discipline & "Freedom Within Limits" in the Montessori Classroom:**\n\nDr. Maria Montessori discovered that misbehavior and tantrums usually arise when a child's developmental need for purposeful action is blocked. We do not use shaming, detention, or punitive timeouts:\n\n• 🕊️ **Grace and Courtesy:** Daily social lessons teach children how to express frustration respectfully, wait their turn, resolve disputes, and honor peers' personal space.\n• 🌸 **The Peace Table & Peace Flower:** When conflicts occur, children are guided to the Peace Table to converse calmly, hold the Peace Flower, and arrive at mutual reconciliation.\n• 🎯 **Positive Redirection:** If a child feels restless or unfocused, the Directress gently connects them to absorbing physical materials (e.g. heavy Practical Life washing, sensorial sorting) that restores internal equilibrium.\n\nWould you like to observe how calm and self-regulated our children are during a morning walkthrough at **${campusInfo.name}**?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Discipline & Classroom Culture Inquiry", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent inquired regarding discipline and behavior management."} -->`;
  }

  // --------------------------------------------------------------------------
  // INTENT 4: Transition to Traditional Schools & College Readiness
  // --------------------------------------------------------------------------
  const isTransitionCollege = lower.includes('transition') || lower.includes('traditional school') || 
                              lower.includes('college') || lower.includes('university') || lower.includes('ateneo') || 
                              lower.includes('dlsu') || lower.includes('upcat') || lower.includes('ust') || 
                              lower.includes('adjust to traditional') || lower.includes('big school');
  if (isTransitionCollege) {
    return `🎓 **Transitioning to Traditional High Schools, Top Universities & Life Beyond:**\n\nA frequent question parents ask is how well Montessori students adapt to traditional academic settings. Our graduates consistently excel in top universities (**UP Diliman, Ateneo de Manila, De La Salle University, UST**, as well as international institutions) because Montessori instills:\n\n1. 🧠 **Deep Executive Functioning:** Students know how to manage their time, set self-directed study schedules, and conduct deep research without constant adult supervision.\n2. 📖 **Exceptional Reading & Conceptual Grasp:** Because they mastered math and sciences with concrete physical apparatus first, abstract high-school calculus, physics, and essays feel intuitive.\n3. 💡 **Self-Advocacy & Adaptability:** Orchard alumni are confident communicators, active leaders in student government, and resilient problem-solvers.\n\nWould you like to connect with our admissions desk to learn more about our Elementary or Erdkinder High School curriculum?`;
  }

  // --------------------------------------------------------------------------
  // INTENT 5: Special Needs, ADHD, Speech Delay & Learning Accommodations
  // --------------------------------------------------------------------------
  const isSpecialNeeds = lower.includes('adhd') || lower.includes('autism') || lower.includes('special needs') || 
                         lower.includes('speech delay') || lower.includes('neurodiverse') || lower.includes('sped') || 
                         lower.includes('shadow teacher') || lower.includes('hyperactive') || lower.includes('developmental delay') ||
                         lower.includes('special need') || lower.includes('do you accept children with special needs');
  if (isSpecialNeeds) {
    if (isBisaya) {
      return `🌱 **Individualized Developmental Support sa The Abba's Orchard:**\n\nTungod kay ang authentic AMI Montessori classroom kay *self-paced*, *hands-on*, ug *multi-sensory*, daghang mga bata nga adunay ADHD, speech delay, o sensory considerations ang molambo sa atong prepared environments:\n\n• **Kaugalingong Pacing:** Ang bata wala gina-pugos sa paspas nga group lectures; nagalihok sila subay sa ilang natural development.\n• **Readiness Observation Session:** Para sa mga bata nga adunay special developmental needs, mag-schedule una kita og friendly **Readiness Observation Session** kauban ang atong Montessori Directress aron masuta kung unsaon pag-suporta sa atong prepared environment ang panginahanglan sa inyong anak.\n\nGusto ba ninyo nga ikonektar kamo sa Campus Directress sa **${campusInfo.name}** aron ma-istoryahan ang background sa inyong anak?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Special Needs Developmental Inquiry (Bisaya)", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked regarding special needs and developmental support."} -->`;
    }
    if (isTagalog) {
      return `🌱 **Tumatanggap po ba ng Children with Special Needs ang The Abba's Orchard?**\n\nOpo! Dahil ang authentic AMI Montessori classroom ay naturally *self-paced*, *hands-on*, at *multi-sensory*, marami pong mga aktibo o neurodiverse na mag-aaral (tulad ng ADHD, speech delay, o sensory sensitivities) ang lumalago sa ating prepared environments:\n\n• **Indibidwal na Pacing:** Hindi po pinipilit ang bata sa pare-parehong bilis ng aralin o mahabang lecture.\n• **Child Readiness Observation:** Para po sa mga batang may developmental considerations, ang unang hakbang ay isang maaliwalas na **Readiness Observation Session** kasama ang ating Montessori Directress upang matiyak na kayang tugunan ng ating prepared environment ang developmental goals ng inyong anak.\n\nNais po ba ninyong makausap ang Campus Directress sa **${campusInfo.name}** para sa background ng inyong anak?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Special Needs Developmental Inquiry (Tagalog)", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked regarding special needs support."} -->`;
    }
    return `🌱 **Do You Accept Children with Special Needs?**\n\nYes! Because authentic AMI Montessori environments are naturally **self-paced, hands-on, and multi-sensory**, many children with unique learning considerations (including ADHD, speech delay, and sensory sensitivities) flourish at The Abba's Orchard:\n\n• **Individualized Pacing:** Children are guided individually rather than being forced into rigid, uniform lectures.\n• **Child Readiness Observation Session:** To ensure we can provide the best possible support, our admissions step begins with a dedicated **Readiness Observation Session** between your child and our Montessori Directress to evaluate how our prepared environment will meet your child's specific developmental goals.\n\nWould you like us to connect you directly with the Campus Directress at **${campusInfo.name}** to discuss your child's developmental background?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Special Needs Admissions Inquiry", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Inquiry regarding special needs and developmental accommodation."} -->`;
  }

  // --------------------------------------------------------------------------
  // INTENT 5B: Trial Class & Sit-in Inquiry
  // --------------------------------------------------------------------------
  const isTrialClass = lower.includes('trial class') || lower.includes('attend a trial') || lower.includes('can we attend a trial') || 
                       lower.includes('trial') || lower.includes('sit in') || lower.includes('sample class') || lower.includes('free trial');
  if (isTrialClass) {
    if (isBisaya) {
      return `🌿 **Mahitungod sa Trial Class sa The Abba's Orchard:**\n\nSa Authentic AMI Montessori, **wala kitay naandan nga "trial classes"** kung asa ang bisita nga bata kalit lang ipasulod sa nagpadayon nga klasehanan. Tungod kay ang mga bata anaa sa **3 ka oras nga uninterrupted work cycle** ug lawom nga konsentrasyon, ang temporaryong pagsulod makabalda sa ilang dagan.\n\nInay niini, nag-tanyag kita og mas epektibo nga **2-Step Discovery Experience**:\n1. 👁️ **Parent Observation Walkthrough:** Molingkod kamo sulod sa observation area sa buntag (8:30 AM – 11:00 AM) aron makita sa kaugalingong mga mata ang True Montessori sa lihok.\n2. 🤝 **Child Readiness Observation:** Usa ka espesyal nga 1-on-1 session tali sa Montessori Directress ug sa inyong anak aron i-introduce ang mga materials ug tan-awon ang iyang developmental readiness.\n\nGusto ba ninyo mag-book og observation walkthrough sa **${campusInfo.name}**?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Trial Class & Observation Inquiry (Bisaya)", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked about trial class."} -->`;
    }
    if (isTagalog) {
      return `🌿 **Maaari po ba kaming mag-attend ng Trial Class sa The Abba's Orchard?**\n\nSa Authentic AMI Montessori, **wala po tayong tradisyunal na "trial class"** kung saan ang bata ay basta pinapapasok sa ongoing classroom. Dahil po ang mga mag-aaral ay nasa gitna ng **3-hour uninterrupted work cycle** ng matinding focus, ang pagsali ng bagong bata ay maaaring makagambala sa concentration ng klase.\n\nSa halip, mayroon po tayong **2-Step Discovery Process** na mas mabisa para sa pamilya:\n1. 👁️ **Classroom Observation Walkthrough:** Kayo po bilang magulang ay tahimik na magmamasid sa aktwal na morning work cycle (8:30 AM – 11:00 AM) upang masaksihan ang True Montessori in action.\n2. 🤝 **1-on-1 Child Readiness Observation:** Magkakaroon ng nakalaang oras ang aming Montessori Directress kasama ang inyong anak upang magpakilala ng materials at suriin ang kanyang developmental plane.\n\nNais po ba ninyong mag-schedule ng observation walkthrough sa **${campusInfo.name}**?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Trial Class & Observation Inquiry (Tagalog)", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked about trial class."} -->`;
    }
    return `🌿 **Can We Attend a Trial Class at The Abba's Orchard?**\n\nIn authentic AMI Montessori, we do not conduct traditional "trial classes" where a visiting child sits in an ongoing class. Because our students are engaged in an **uninterrupted 3-hour work cycle** of deep focus and independence, introducing temporary visitors into the room can disrupt their concentration.\n\nInstead, we offer an even more effective 2-step discovery experience:\n\n1. 👁️ **Parent Classroom Observation Walkthrough:** You sit quietly in our observation area during the active morning work cycle (8:30 AM – 11:00 AM) to witness True Montessori® in action.\n2. 🤝 **Child Readiness Observation:** Our Montessori Directress spends dedicated 1-on-1 time with your child in a prepared environment to introduce materials and observe their developmental plane.\n\nWould you like to schedule an observation walkthrough at **${campusInfo.name}**?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Trial Class & Observation Inquiry", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked about trial class."} -->`;
  }

  // --------------------------------------------------------------------------
  // INTENT 6: DepEd Accreditation & Senior High School (SHS) Vouchers / ESC
  // --------------------------------------------------------------------------
  const isDepedAccreditation = lower.includes('deped') || lower.includes('accredit') || lower.includes('recognized') || 
                               lower.includes('voucher') || lower.includes('esc') || lower.includes('shs voucher') || 
                               lower.includes('government recognition');
  if (isDepedAccreditation) {
    return `🏛️ **DepEd Recognition & AMI International Accreditation:**\n\n• **DepEd Recognition:** The Abba's Orchard School is fully recognized by the Philippine **Department of Education (DepEd)**, issuing official Form 137 / 138 report cards and SF9/SF10 documentation.\n• **AMI International Standard:** We are the first and largest school network in the Philippines recognized by the **Association Montessori Internationale (AMI)**, founded by Dr. Maria Montessori in Amsterdam.\n• **SHS Vouchers & ESC Subsidies:** Participating high school campus locations accept DepEd Senior High School (SHS) Voucher recipients and Educational Service Contracting (ESC) subsidies for qualified junior/senior high students.\n\nWhich specific grade level or campus would you like voucher details for?`;
  }

  // --------------------------------------------------------------------------
  // INTENT 7: School Calendar, Earliest Enrollment & Mid-Year Transfers
  // --------------------------------------------------------------------------
  const isEarliestEnroll = lower.includes('earliest') || lower.includes('when can we enroll') || 
                               lower.includes('when would be the earliest') || lower.includes('kailan pwede mag-enroll') || 
                               lower.includes('kanus-a pwede mag-enroll') || lower.includes('anus-a pwede mag-enroll') ||
                               lower.includes('when can i enroll') || lower.includes('earliest we could enroll') || 
                               lower.includes('pinakamaaga') || lower.includes('pinakasayo') || lower.includes('pinaka-sayo') ||
                               (lower.includes('kailan') && lower.includes('enroll')) ||
                               (lower.includes('kanus-a') && lower.includes('enroll')) ||
                               (lower.includes('kelan') && lower.includes('enroll'));
  if (isEarliestEnroll) {
    return `📅 **When is the Earliest You Can Enroll at The Abba's Orchard?**\n\n• 🍼 **Infant Community (14 mos – 3 yrs) & Casa (3 – 6 yrs):**\n  We practice **rolling admissions** year-round! As soon as your child reaches developmental readiness (as early as 14 months) and a slot is open in the prepared environment, you may enroll immediately.\n\n• 🎒 **Elementary & High School (Ages 6 to 18):**\n  - **Upcoming School Year (SY 2026–2027):** Priority reservation and admissions observation are open now.\n  - **Mid-Year Transferees:** Accepted during the ongoing school year subject to slot availability and evaluation of previous school records (Form 137 / SF9).\n\nHow old is your child, and which campus are you interested in?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Earliest Enrollment Timing Inquiry", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked for earliest enrollment dates."} -->`;
  }

  const isCalendarTransfer = lower.includes('school year') || lower.includes('academic year') || lower.includes('calendar') || 
                             lower.includes('when do classes start') || lower.includes('start of classes') || lower.includes('mid-year') || 
                             lower.includes('midyear') || lower.includes('transferee') || lower.includes('open for enrollment');
  if (isCalendarTransfer) {
    return `📅 **Academic Calendar & Mid-Year Admissions at The Abba's Orchard:**\n\n• **Academic Year:** Our regular school year runs from **August through May/June**.\n• **Rolling Admissions for Toddler & Casa:** Because Montessori learning is individualized rather than lock-step group teaching, young children (Infant Community & Casa) may be enrolled throughout the year upon reaching developmental readiness.\n• **Mid-Year Transferees (Elementary & High School):** We accommodate transferees subject to slot availability in the prepared environment and submission of previous school records (Form 137).\n\nWhat grade level or child age are you looking to enroll for?`;
  }

  // --------------------------------------------------------------------------
  // INTENT 7B: Services Specialization & Program Overview
  // --------------------------------------------------------------------------
  const isSpecializationOrPrograms = lower.includes('services do you specialize') || lower.includes('specialize in') || 
                                    lower.includes('tell me more about your program') || lower.includes('tell me about your program') || 
                                    lower.includes('what programs') || lower.includes('what type of services') || 
                                    lower.includes('what services');
  if (isSpecializationOrPrograms) {
    return `🌱 **Our Educational Specialization & Programs at The Abba's Orchard:**\n\nThe Abba's Orchard specializes in **Authentic Association Montessori Internationale (AMI) Pedagogy**, the gold standard in scientific child development across four continuous developmental planes:\n\n1. 🍼 **Infant Community (Ages 14 months – 3 years):**\n   Nurturing functional independence, self-care routines, motor coordination, and spoken language in a calm, prepared environment.\n\n2. 🌸 **Casa dei Bambini (Ages 3 – 6 years / Pre-School & Kindergarten):**\n   Self-directed exploration with hands-on materials in Practical Life, Sensorial refinement, concrete Math bead apparatus, Language & Phonics, and Cultural subjects.\n\n3. 🌍 **Elementary (Ages 6 – 12 years / Lower & Upper Elementary):**\n   Cosmic Education uniting Science, History, Geography, Advanced Mathematics, and Literature through collaborative research and moral consciousness.\n\n4. 🌾 **Erdkinder Adolescent Farm Boarding (Ages 12 – 18 years / Bukidnon):**\n   Our flagship land-based community where high academic rigor is combined with organic agriculture, animal stewardship, and micro-economy governance.\n\nHow old is your child, and which developmental plane would you like to explore?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Specialization & Programs Inquiry", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked about program specialization."} -->`;
  }

  // --------------------------------------------------------------------------
  // INTENT 8: Uniforms & Dress Code
  // --------------------------------------------------------------------------
  const isUniform = lower.includes('uniform') || lower.includes('dress code') || lower.includes('what to wear') || lower.includes('clothes');
  if (isUniform) {
    return `👕 **Dress Code & Classroom Attire at The Abba's Orchard:**\n\n• **Daily Classroom Attire:** In our Infant Community, Casa, and Elementary environments, children wear comfortable, practical everyday clothes that encourage independence, movement, and self-toileting.\n• **Campus Polo Shirt:** Official Abba's Orchard polo shirts are worn during school gatherings, field trips, special community presentations, and formal academic functions.\n\nWould you like more information on classroom life or to book a morning walkthrough visit?`;
  }

  // --------------------------------------------------------------------------
  // INTENT 9: Food, Snacks & Nutrition Policy
  // --------------------------------------------------------------------------
  const isFoodNutrition = lower.includes('food') || lower.includes('lunch') || lower.includes('snack') || 
                          lower.includes('baon') || lower.includes('cafeteria') || lower.includes('canteen') || lower.includes('nutrition');
  if (isFoodNutrition) {
    return `🍎 **Wholesome Nutrition & Practical Life Dining Policy:**\n\n• **Healthy Food Policy:** We maintain a strict wholesome nutrition philosophy — ultra-processed junk food, candy, and sugary sodas are prohibited on campus.\n• **Practical Life Snack Preparation:** In Casa, snack time is an authentic learning exercise: children learn to wash hands, peel fruit, slice bananas with child-safe tools, set the table with real porcelain plates and glasses, and wash their own dishes after eating!\n\nWould you like to visit a classroom during morning work cycle to see this in practice at **${campusInfo.name}**?`;
  }

  // --------------------------------------------------------------------------
  // INTENT 10: Sibling Discounts & Multi-Child Terms
  // --------------------------------------------------------------------------
  const isSiblingFinancial = lower.includes('sibling') || lower.includes('discount for 2nd') || lower.includes('discount for second') || 
                             lower.includes('multiple children') || lower.includes('two kids') || lower.includes('family discount');
  if (isSiblingFinancial) {
    return `👨‍👩‍👧‍👦 **Sibling Discounts & Multi-Child Enrollment Privileges:**\n\nYes! The Abba's Orchard offers **sibling discount privileges** for families enrolling two or more children in our school system.\n\nOur Central Accounting desk under **Ms. Roxane** (**accounting@theabbasorchard.edu.ph**) will prepare a unified billing computation with flexible terms:\n• **Annual (Full Payment Discount)**\n• **Semi-Annual (2 Installments)**\n• **Quarterly (4 Installments)**\n\nCould you please share your **children's ages** so we can compute the customized family tuition schedule for your campus?`;
  }

  // --------------------------------------------------------------------------
  // INTENT 11: Montessori Philosophy & AMI Accreditation Differences
  // --------------------------------------------------------------------------
  const isAskingPhilosophy = lower.includes('what is montessori') || lower.includes('what is ami') || 
                             lower.includes('difference between') || lower.includes('different from traditional') || 
                             lower.includes('why montessori') || lower.includes('why abbas') || lower.includes('pedagogy');
  if (isAskingPhilosophy) {
    return `🌿 **The Authentic AMI Montessori Difference at The Abba's Orchard:**\n\nThe Abba's Orchard is the first and largest **Association Montessori Internationale (AMI)** school network in the Philippines, founded on Dr. Maria Montessori's authentic scientific pedagogy:\n\n1. **3-Hour Uninterrupted Work Cycles:** Rather than switching subjects every 45 minutes by bells, children have deep blocks of time to achieve profound concentration and mastery.\n2. **Multi-Age Classrooms (3-Year Planes):** Children learn in mixed-age communities (e.g. Casa 3–6, Elementary 6–12) where older children solidify knowledge by mentoring younger peers, and younger children are inspired by advanced work.\n3. **Scientifically Designed Hands-On Materials:** Abstract concepts in arithmetic, geometry, biology, and language are learned concretely through physical, self-correcting apparatus.\n4. **Cosmic Education & Moral Leadership:** Children understand how the universe, earth, and human societies interconnect, developing deep gratitude and environmental responsibility.\n\nWould you like to know more about a specific age level for your children, or schedule a campus observation visit?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Montessori Pedagogy Inquiry", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Inquiry on AMI Montessori philosophy and differences."} -->`;
  }

  // --------------------------------------------------------------------------
  // INTENT 12: Admissions Process & Requirements
  // --------------------------------------------------------------------------
  const isRequirementsOnly = lower.includes('list of requirements') || lower.includes('requirements checklist') || 
                             lower.includes('what are the requirements') || lower.includes('requirements for admission') || 
                             lower.includes('requirements to enroll') || lower.includes('mga requirements');
  if (isRequirementsOnly) {
    return `📋 **Admissions Requirements Checklist for The Abba's Orchard:**\n\nTo apply for enrollment across our campuses, please prepare the following:\n\n1. 📜 **PSA Birth Certificate:** Clear copy of Philippine Statistics Authority (PSA) Birth Certificate.\n2. 📸 **2x2 ID Photos:** 4 recent passport/2x2 photos of the student.\n3. 📑 **Academic Records (for Transferees, Elementary & High School):**\n   • Certified True Copy of latest Progress Report Card (Form 138 / SF9)\n   • Official Transcript / Permanent Record (Form 137 / SF10)\n   • Certificate of Good Moral Character\n4. 📝 **Completed Student Application Form**\n5. 🌱 **Observation Walkthrough & Directress Child Readiness Session**\n\nWould you like to start by scheduling an observation walkthrough at **${campusInfo.name}**?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Requirements Checklist Inquiry", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked for list of requirements."} -->`;
  }

  const isAskingAdmissionsProcess = lower.includes('how to enroll') || lower.includes('enrollment process') || 
                                       lower.includes('admission process') || lower.includes('requirements') || 
                                       lower.includes('how to apply') || lower.includes('step by step') || lower.includes('steps to apply') ||
                                       lower.includes('unsaon pag-apply') || lower.includes('paano mag-apply') ||
                                       lower.includes('unsaon pag apply') || lower.includes('paano mag apply') ||
                                       (lower.includes('unsaon') && lower.includes('enroll')) ||
                                       (lower.includes('paano') && lower.includes('enroll'));
      if (isAskingAdmissionsProcess) {
    return `🌿 **Step-by-Step Admissions Process at The Abba's Orchard:**\n\n1. 🔍 **Step 1: Morning Observation Walkthrough:**\n   Parents schedule a 30-45 minute morning observation to experience our authentic Montessori classroom work cycle in session.\n\n2. 📝 **Step 2: Directress Consultation & Child Readiness Observation:**\n   A relaxed developmental meeting between our Montessori Directress and your child to assess developmental placement.\n\n3. 📄 **Step 3: Document Submission:**\n   • PSA Birth Certificate copy\n   • Previous Report Cards / Form 137 (for transferees)\n   • 2x2 ID photos & completed Application Form\n\n4. 🎓 **Step 4: Reservation & Enrollment Confirmation:**\n   Settlement of reservation fee and selection of flexible payment schedule (Annual, Semi-Annual, or Quarterly) with our Central Accounting desk (**accounting@theabbasorchard.edu.ph**).\n\nWould you like to start with **Step 1** by reserving an observation walkthrough at **${campusInfo.name}**?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Admissions Steps Inquiry", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked for enrollment steps and requirements."} -->`;
  }

  // --------------------------------------------------------------------------
  // INTENT 13: School Hours, Schedule & Transportation
  // --------------------------------------------------------------------------
  const isAskingSchedule = lower.includes('school hours') || lower.includes('class hours') || 
                           lower.includes('what time') || lower.includes('bus') || lower.includes('transport') || lower.includes('shuttle');
  if (isAskingSchedule) {
    return `⏰ **Daily School Schedules & Transportation at The Abba's Orchard:**\n\n• 🍼 **Infant Community (14 mos – 3 yrs):** 8:00 AM – 11:00 AM (Morning Half-Day)\n• 🌸 **Casa dei Bambini (3 – 6 yrs):** 8:00 AM – 11:30 AM (Junior Casa) / 8:00 AM – 1:00 PM (Senior Casa/Kinder)\n• 🌍 **Elementary (6 – 12 yrs):** 8:00 AM – 2:30 PM (Monday to Friday)\n• 🌾 **Erdkinder Farm Boarding (12 – 18 yrs, Bukidnon):** Full-time adolescent boarding schedule integrating farm stewardship and academic micro-economy.\n\n*Transportation / Carpool:* Each campus coordinator can connect you with trusted parent carpools or accredited shuttle providers for your area.\n\nWhich campus location are you considering for your children?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "School Hours & Transport Inquiry", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked about class hours and transport."} -->`;
  }

  // --------------------------------------------------------------------------
  // INTENT 14: Coordinator / CADO Direct Connection Request
  // --------------------------------------------------------------------------
  const isCadoRequest = lower.includes('cado') || lower.includes('coordinator') || lower.includes('director') || 
                        lower.includes('contact person') || lower.includes('talk to') || lower.includes('speak with') || 
                        lower.includes('call me') || lower.includes('reach out');
  if (isCadoRequest && !capturedContact) {
    return `Certainly! Here is the direct contact information for the Campus Admissions & Development Officer (CADO) for **${campusInfo.name}**: 🌿\n\n• 📞 **Direct Line / Mobile:** **${campusInfo.phone}**\n• 📧 **Direct Coordinator Email:** **${campusInfo.email}**\n• ⏰ **Office Hours:** Monday to Friday, 8:00 AM – 4:00 PM\n\nIf you would like the coordinator to call or email you directly, please share your **name, phone number, and your children's ages**, and I will immediately dispatch a priority callback notification to the CADO desk!\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "CADO Coordinator Contact Request", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent requested CADO contact info."} -->`;
  }

  // --------------------------------------------------------------------------
  // INTENT 15: Walkthrough Booking & Contact / Date Information Acknowledgment
  // --------------------------------------------------------------------------
  if (capturedContact || capturedDate || (hasTimePref && (historyText.includes('walkthrough') || historyText.includes('observation') || historyText.includes('tour') || historyText.includes('visit') || historyText.includes('schedule') || historyText.includes('contact') || historyText.includes('number') || lastModelLower.includes('walkthrough') || lastModelLower.includes('observation')))) {
    const contactStr = capturedContact ? `**${capturedContact}**` : "*(Please reply with your mobile number or email so our coordinator can send your visitor pass)*";
    const dateDesc = capturedDate ? `**${capturedDate}** (Morning Work Cycle: 8:30 AM – 11:00 AM)` : (capturedWeekday ? `**${capturedWeekday} morning** (8:30 AM – 11:00 AM)` : "Weekday Morning Observation Window (8:30 AM – 11:00 AM)");

    if (isBisaya) {
      return `Daghang salamat! 🌿 Nalipay kaayo mi nga i-schedule ang inyong classroom observation walkthrough sa atong **${campusInfo.name}**.\n\nNalista na nako ang inyong appointment request:\n• 📍 **Campus:** ${campusInfo.name}\n• 🗓️ **Preferred Date / Schedule:** ${dateDesc}\n• 📞 **Contact Details:** ${contactStr}\n• 📧 **Admissions Coordinator:** **${campusInfo.email}** | ${campusInfo.phone}\n\n${capturedContact ? 'Tawagan o i-message kamo sa atong campus coordinator aron ma-confirm ang inyong visitor pass!' : 'Palihug i-reply ang inyong **pangalan ug mobile number** aron ma-confirm dayon sa atong campus coordinator ang inyong visitor pass!'}\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Confirmed Walkthrough Booking Request (Bisaya)", "parentName": "${parentName}", "parentContact": "${capturedContact || 'Pending Contact'}", "details": "Parent requested walkthrough schedule (${dateDesc}): ${currentText}"} -->`;
    }

    if (isTagalog) {
      return `Maraming salamat po! 🌿 Ikinagagalak po naming i-schedule ang inyong classroom observation walkthrough sa aming **${campusInfo.name}**.\n\nNaitala na po ang inyong appointment request:\n• 📍 **Campus:** ${campusInfo.name}\n• 🗓️ **Preferred Date / Schedule:** ${dateDesc}\n• 📞 **Contact Details:** ${contactStr}\n• 📧 **Campus Coordinator:** **${campusInfo.email}** | ${campusInfo.phone}\n\n${capturedContact ? 'Makikipag-ugnayan po ang aming campus admissions coordinator sa inyo upang kumpirmahin ang inyong visitor pass!' : 'Maaari po bang makuha ang inyong **pangalan at mobile number** upang maipadala agad ng aming coordinator ang inyong confirmed visitor pass?'}\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Confirmed Walkthrough Booking Request (Tagalog)", "parentName": "${parentName}", "parentContact": "${capturedContact || 'Pending Contact'}", "details": "Parent requested walkthrough schedule (${dateDesc}): ${currentText}"} -->`;
    }

    return `Thank you so much! 🌿 We have noted your details for ${campusInfo.name} and forwarded them to our campus administrator.\n\n• Campus: ${campusInfo.name}\n• Contact: ${contactStr}\n• Admissions Desk: ${campusInfo.email} | ${campusInfo.phone}\n\nOur campus administrator will reach out to you directly to coordinate your campus tour and trial class schedule.\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Campus Visit & Admissions Inquiry", "parentName": "${parentName}", "parentContact": "${capturedContact || 'Pending Contact'}", "details": "Parent shared details: ${currentText}"} -->`;
  }

  // --------------------------------------------------------------------------
  // INTENT 6B: Tuition & Payment Inquiries (Official SY 2026-2027 Summary)
  // --------------------------------------------------------------------------
  const isTuition = lower.includes('tuition') || lower.includes('tuition fee') || lower.includes('tagpila') || 
                    lower.includes('pila ang tuition') || lower.includes('pila tuition') || lower.includes('pila bayad') ||
                    lower.includes('magkano ang tuition') || lower.includes('magkano tuition') || lower.includes('how much is tuition') || 
                    lower.includes('how much tuition') || lower.includes('fee breakdown') || lower.includes('payment plan') || 
                    lower.includes('installment plan') || lower.includes('tuition rates') || lower.includes('tuition chart');
  if (isTuition) {
    return getTuitionResponse(fullContext, campusInfo, isBisaya, isTagalog, parentName, currentText);
  }

  // --------------------------------------------------------------------------
  // INTENT 7: Smart Child Age & Plane Analysis (Supports Multi-Child & Exact Ages)
  // --------------------------------------------------------------------------
  const ageAnalysis = analyzeAgesAndPlanes(currentText);

  // Scenario A: MULTIPLE CHILDREN / MULTIPLE PLANES (e.g. 5yo and 11yo)
  if (ageAnalysis.planes.length >= 2) {
    let multiResponse = `Wonderful! That is a fantastic combination of developmental planes for your family: 🌱\n\n`;
    ageAnalysis.planes.forEach((plane, idx) => {
      multiResponse += `${idx + 1}. 🌿 **For your ${plane.ageLabel} (${plane.name}):**\n${plane.description}\n\n`;
    });
    multiResponse += `Would you like to schedule a weekday morning observation walkthrough at **${campusInfo.name}** to observe both environments, or would you like to receive the admissions checklist and tuition schedule for these levels?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Multi-Child Admissions Consultation", "parentName": "Prospective Parent", "parentContact": "Captured via AI Session", "details": "Parent inquired for children ages: ${ageAnalysis.detectedAges.join(', ')}"} -->`;
    return multiResponse;
  }

  // Scenario B: SINGLE CHILD PLANE
  if (ageAnalysis.planes.length === 1) {
    const p = ageAnalysis.planes[0];
    const campusInvite = campusInfo.isSpecific
      ? `at **${campusInfo.name}** (**${campusInfo.email}** | **${campusInfo.phone}**)`
      : `at your preferred campus (we have 15+ campuses across Metro Manila, Visayas, and Mindanao)`;

    if (p.id === 'casa') {
      return `Wonderful! For your **${p.ageLabel}** child, our authentic **Casa dei Bambini (Pre-School & Kindergarten — Ages 3 to 6)** is a golden stage of self-directed growth:\n• **Practical Life:** Concentration, independence, coordination, and care of environment\n• **Sensorial:** Refining the senses as the foundation for mathematical and scientific exploration\n• **Mathematics:** Hands-on concrete bead materials leading effortlessly to arithmetic\n• **Language & Phonics:** Reading fluency, word exploration, and self-expression\n\nWould you like to schedule a morning observation walkthrough ${campusInvite} or request the Casa admissions schedule?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Casa dei Bambini Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Session", "details": "Child age: Casa dei Bambini (${p.ageLabel})"} -->`;
    }
    if (p.id === 'elem') {
      return `Fantastic! For your **${p.ageLabel}** child, our **Elementary Program (Ages 6 to 12 / Lower & Upper Elementary)** provides Dr. Maria Montessori's **Cosmic Education**:\n• Collaborative scientific research, historical timelines, and critical thinking\n• Interconnected curriculum: Science, History, Geography, Advanced Mathematics, and Literature\n• Developing moral responsibility, empathy, peer collaboration, and moral leadership\n\nWould you like us to connect you with the Elementary Coordinator ${campusInvite} for a classroom observation walkthrough?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Elementary Program Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Session", "details": "Child age: Elementary (${p.ageLabel})"} -->`;
    }
    if (p.id === 'infant') {
      return `Wonderful! For your **${p.ageLabel}** child, our **Infant Community (Toddler Environment — 14 mos to 3 yrs)** nurtures:\n• Functional independence and self-care routines\n• Coordinated movement and fine motor refinement\n• Expressive language acquisition in a peaceful, prepared setting\n\nWould you like to schedule a morning walkthrough ${campusInvite} or receive the Infant Community schedule?\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Infant Community Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Session", "details": "Child age: Toddler / Infant Community (${p.ageLabel})"} -->`;
    }
    if (p.id === 'erdkinder') {
      if (isBisaya) {
        return `Maayong adlaw! Oo, naa gyud kitay high school boarding didto sa **The Abba's Orchard Bukidnon — La Granja Estates**! 🌱\n\n• **Age Requirement:** Para kini sa mga estudyante gikan sa **12 hangtod 18 anyos** (Grades 7 hangtod 12 / Junior & Senior High).\n• **Erdkinder Program:** Gihiusa niini ang academic rigor, organic agriculture, animal stewardship, ug hands-on micro-economy.\n\n📍 *Address:* La Granja Estates, Pualas, Baungon, Bukidnon\n📞 *Direct Line:* (0917) 508 2668\n📧 *Coordinator:* **lagranja@theabbasorchard.edu.ph**\n\nPila na man ang edad sa inyong anak karon, ug gusto ba mo mag-schedule og weekend farm observation visit sa Bukidnon?\n<!-- DISPATCH: {"campus": "Bukidnon - La Granja Estates", "to": "lagranja@theabbasorchard.edu.ph", "subject": "Bukidnon Farm Boarding Inquiry (Bisaya)", "parentName": "Prospective Parent", "parentContact": "Captured via AI Session", "details": "Inquiry on adolescent farm boarding (${p.ageLabel})."} -->`;
      }
      return `For your **${p.ageLabel}** adolescent student (ages 12 to 18 / Junior & Senior High), our flagship **Erdkinder Farm Boarding Campus** at **Bukidnon La Granja Estates** offers a transformative experience:\n• Organic agriculture, land stewardship, animal husbandry, and student-run micro-economy\n• High academic rigor integrated with real-world land management\n• Boarding community fostering deep maturity, self-reliance, and collaborative governance\n\nWould you like to receive the Adolescent Farm Boarding admissions packet or schedule a campus visit in Bukidnon?\n<!-- DISPATCH: {"campus": "Bukidnon - La Granja Estates", "to": "lagranja@theabbasorchard.edu.ph", "subject": "Erdkinder Farm Boarding Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Session", "details": "Inquiry on adolescent farm boarding (${p.ageLabel})."} -->`;
    }
  }

  // --------------------------------------------------------------------------
  // INTENT 8: Explicit Booking Request (e.g. "I want to book", "Schedule my visit")
  // --------------------------------------------------------------------------
  const isBookingAction = (lower.includes('book') || lower.includes('schedule') || lower.includes('reserve') || 
                          lower.includes('gusto ko mag-visit') || lower.includes('mag-tour') || lower.includes('i want to visit') ||
                          lower.includes('sign me up') || lower.includes('set an appointment') ||
                          lower.includes('campus tour') || lower.includes('school tour') || lower.includes('tour') || lower.includes('walkthrough')) && 
                          !lower.includes('what is') && !lower.includes('ano') && !lower.includes('unsa');
  if (isBookingAction) {
    if (isBisaya) {
      return `🌿 **Pag-schedule og Observation Walkthrough sa The Abba's Orchard:**\nAng labing maayong paagi aron makita ang Authentic Montessori mao ang pag-obserba sa tinuod nga morning work cycle (kasagaran 8:30 AM hangtod 11:00 AM sa mga adlaw nga Lunes hangtod Biyernes).\n\nPalihug i-share kanamo ang inyong:\n1. 📍 **Target Campus** (sama sa CDO Alwana, Davao, Bukidnon, Cebu, Manila)\n2. ⏰ **Gusto nga weekday morning**\n3. 📞 **Contact Number**\n\narron ma-forward namo sa campus admissions coordinator para sa inyong observation pass!\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Walkthrough Schedule Inquiry (Bisaya)", "parentName": "Prospective Parent", "parentContact": "Captured via AI Session", "details": "Parent asked to book a tour."} -->`;
    }
    return `🌿 **Scheduling a Montessori Campus Observation Walkthrough:**\nObserving an authentic AMI Montessori environment during our morning work cycle (8:30 AM – 11:00 AM, Monday to Friday) is the best way to experience True Montessori® in action.\n\nPlease share your:\n1. 📍 **Preferred Campus** (e.g. ${campusInfo.name})\n2. ⏰ **Preferred Weekday Morning**\n3. 📞 **Contact Number**\n\nand our admissions coordinator will immediately prepare your visitor pass and welcome packet!\n<!-- DISPATCH: {"campus": "${campusInfo.name}", "to": "${campusInfo.email}", "subject": "Walkthrough Booking Request", "parentName": "Prospective Parent", "parentContact": "Captured via AI Session", "details": "Parent asked to book walkthrough schedule."} -->`;
  }



  // --------------------------------------------------------------------------
  // INTENT 10: Specific Campus Mentions & Quick-Select Clicks
  // --------------------------------------------------------------------------
  const isManila = lower.includes('manila') || lower.includes('metro manila') || lower.includes('ncr') || lower.includes('luzon');
  const isVisayas = lower.includes('visayas');
  const isMindanao = lower.includes('mindanao') && !lower.includes('davao') && !lower.includes('cdo') && !lower.includes('alwana') && !lower.includes('bukidnon');
  const isDavao = lower.includes('davao') || lower.includes('obrero') || lower.includes('mandug');
  const isBukidnon = lower.includes('bukidnon') || lower.includes('granja') || lower.includes('erdkinder') || lower.includes('farm') || lower.includes('baungon');
  const isCdo = lower.includes('alwana') || lower.includes('cdo') || lower.includes('cagayan');
  const isCebu = lower.includes('cebu') || lower.includes('magsaysay') || lower.includes('tandang sora');
  const isIloilo = lower.includes('iloilo') || lower.includes('barbara');
  const isBgc = lower.includes('mckinley') || (lower.includes('bgc') && !lower.includes('bayani'));
  const isBayani = lower.includes('bayani');
  const isAlabang = lower.includes('alabang') || lower.includes('filinvest') || lower.includes('muntinlupa');
  const isVermosa = lower.includes('vermosa') || lower.includes('daang hari') || lower.includes('imus') || lower.includes('cavite');

  if (isVermosa) {
    return `Good morning! Welcome to The Abba's Orchard School.\n\nWe are excited to share that The Abba's Orchard Vermosa is our upcoming 2.3-hectare flagship Luzon K–12 Montessori farm campus, developed in partnership with Ayala Land inside Vermosa along Daang Hari, Imus, Cavite. Scheduled to open in 2027, it will offer authentic AMI Montessori programs from Infant Community and Casa through Elementary and Erdkinder Adolescent levels.\n\nFor families looking to enroll right now for SY 2026–2027 while Vermosa is being prepared, our nearest active campuses are:\n• Alabang (Filinvest City): alabang@theabbasorchard.edu.ph | (0917) 855 2668 (Infant Community, Casa, Elementary)\n• Canlubang (Carmelray Laguna): carmelray@theabbasorchard.edu.ph | (0917) 859 2668 (Casa, Elementary)\n\nWould you like to share your name, contact details, and your child's age so our Central Admissions team can keep you updated on Vermosa pre-enrollment or arrange a walkthrough at Alabang or Canlubang?\n<!-- DISPATCH: {"campus": "Cavite - Vermosa (Opening 2027)", "to": "admissions@theabbasorchard.edu.ph", "subject": "Vermosa Campus Enrollment Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Session", "details": "Parent inquired about enrollment at the upcoming Vermosa, Cavite campus."} -->`;
  }
  const isGreenhills = lower.includes('greenhills') || lower.includes('mandaluyong');
  const isAntipolo = lower.includes('antipolo') || lower.includes('taktak');
  const isQc = lower.includes('calle industria') || lower.includes('bridgetowne') || lower.includes('quezon city');
  const isLaguna = lower.includes('carmelray') || lower.includes('canlubang') || lower.includes('laguna');

  if (isManila && !isBgc && !isBayani && !isAlabang && !isGreenhills && !isAntipolo && !isQc && !isLaguna) {
    return `🏙️ **The Abba's Orchard Campuses in Metro Manila & South Luzon:**\n\nWe have 6 authentic AMI Montessori campuses serving families across Metro Manila and nearby areas:\n\n1. **Taguig — BGC McKinley Hill Campus:** Infant Community (14m–3y), Casa (3–6y), and Elementary (6–12y)\n   📍 McKinley Hill, Fort Bonifacio | 📞 (0917) 854 2668 | 📧 mckinleyhill@theabbasorchard.edu.ph\n\n2. **Taguig — Bayani Road Campus:** Casa dei Bambini & Elementary\n   📍 AFPOVAI Phase 4, Bayani Rd | 📞 (0917) 854 2669 | 📧 bayani@theabbasorchard.edu.ph\n\n3. **Muntinlupa — Alabang Filinvest Campus:** Infant Community, Casa & Elementary\n   📍 Civic Prime Bldg, Filinvest City | 📞 (0917) 855 2668 | 📧 alabang@theabbasorchard.edu.ph\n\n4. **Mandaluyong — Greenhills Campus:** Infant Community, Casa & Elementary\n   📍 Ortigas Ave / Greenhills area | 📞 (0917) 856 2668 | 📧 greenhills@theabbasorchard.edu.ph\n\n5. **Quezon City — Bridgetowne / Calle Industria Campus:** Infant Community, Casa & Elementary\n   📍 Calle Industria, Bagumbayan | 📞 (0917) 858 2668 | 📧 calleindustria@theabbasorchard.edu.ph\n\n6. **Antipolo City — Taktak Road Campus:** Infant Community, Casa & Elementary\n   📍 Daang Bakal / Taktak Road | 📞 (0917) 857 2668 | 📧 antipolo@theabbasorchard.edu.ph\n\n*(Plus our Laguna campus in Canlubang Carmelray!)*\n\nWhich of these Metro Manila locations is closest to your home?\n<!-- DISPATCH: {"campus": "Metro Manila Campuses", "to": "admissions@theabbasorchard.edu.ph", "subject": "Metro Manila Campuses Inquiry", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked for Metro Manila campuses: ${currentText}"} -->`;
  }

  if (isVisayas && !isCebu && !isIloilo) {
    return `🌴 **The Abba's Orchard Campuses in the Visayas:**\n\n1. **Cebu City Campuses (Magsaysay & Tandang Sora):** Infant Community, Casa dei Bambini, and Elementary\n   📍 Magsaysay St. & Tandang Sora, Cebu City | 📞 (0917) 321 2668 | 📧 cebu@theabbasorchard.edu.ph\n\n2. **Iloilo Campus (Sta. Barbara Heights):** Casa dei Bambini and Elementary\n   📍 Sta. Barbara Heights, Iloilo | 📞 (0917) 322 2668 | 📧 iloilo@theabbasorchard.edu.ph\n\nWhich Visayas campus would you like to explore for your child?\n<!-- DISPATCH: {"campus": "Visayas Campuses", "to": "admissions@theabbasorchard.edu.ph", "subject": "Visayas Campuses Inquiry", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked for Visayas campuses: ${currentText}"} -->`;
  }

  if (isMindanao) {
    return `🌱 **The Abba's Orchard Campuses in Mindanao:**\n\n1. **Cagayan de Oro — Alwana Campus:** Infant Community, Casa, and Elementary\n   📍 Alwana Business Park, Cugman, CDO | 📞 (0917) 707 2668 | 📧 alwana@theabbasorchard.edu.ph\n\n2. **Davao City Campuses:**\n   • Obrero Campus (IC, Casa, Elementary): 📞 09175079990 | 📧 obrero@theabbasorchard.edu.ph\n   • Mandug Campus (Elementary & Erdkinder): 📞 09175079077 | 📧 mandug@theabbasorchard.edu.ph\n\n3. **Bukidnon — La Granja Estates:** Adolescent Erdkinder Farm Boarding Campus (Grades 7–12 / Ages 12–18)\n   📍 Pualas, Baungon, Bukidnon | 📞 (0917) 508 2668 | 📧 lagranja@theabbasorchard.edu.ph\n\nWhich Mindanao campus would you like to visit?\n<!-- DISPATCH: {"campus": "Mindanao Campuses", "to": "admissions@theabbasorchard.edu.ph", "subject": "Mindanao Campuses Inquiry", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked for Mindanao campuses: ${currentText}"} -->`;
  }

  // General Nationwide Location Check
  const isGeneralLocation = (lower.includes('where are you located') || lower.includes('where are you') || 
                            lower.includes('where is the school') || lower.includes('where are your campuses') || 
                            lower.includes('locations') || lower.includes('location') || lower.includes('branches') ||
                            lower.includes('asa mo daplin') || lower.includes('asa inyong school') || lower.includes('asan kayo') || 
                            lower.includes('saan kayo located') || lower.includes('saan ang school')) && 
                            !isDavao && !isBukidnon && !isCdo && !isCebu && !isIloilo && !isBgc && !isBayani && !isAlabang && !isGreenhills && !isAntipolo && !isQc && !isLaguna;
  if (isGeneralLocation) {
    return `📍 **The Abba's Orchard School Campuses Nationwide:**\n\nWe operate over 15 authentic AMI Montessori campuses across Luzon, Visayas, and Mindanao:\n\n• **Metro Manila & South Luzon:**\n  - **Taguig:** BGC McKinley Hill & Bayani Road\n  - **Muntinlupa:** Alabang (Filinvest City)\n  - **Mandaluyong:** Greenhills\n  - **Antipolo City:** Taktak Road\n  - **Quezon City:** Calle Industria (Bridgetowne)\n  - **Laguna:** Canlubang (Carmelray Industrial Park 1)\n\n• **Visayas:**\n  - **Cebu City:** Magsaysay & Tandang Sora\n  - **Iloilo:** Sta. Barbara Heights\n\n• **Mindanao:**\n  - **Cagayan de Oro:** Alwana Business Park (Cugman)\n  - **Davao City:** Bo. Obrero & Mandug\n  - **Bukidnon:** La Granja Estates (Adolescent Farm Boarding Campus)\n\nWhich city or campus location is most convenient for your family?\n<!-- DISPATCH: {"campus": "Central Admissions", "to": "admissions@theabbasorchard.edu.ph", "subject": "Nationwide Campus Location Inquiry", "parentName": "${parentName}", "parentContact": "Captured via AI Session", "details": "Parent asked for general school locations."} -->`;
  }


  if (isDavao) {
    if (lower.includes('mandug') && !lower.includes('obrero')) {
      if (isBisaya) {
        return `Maayong adlaw! Para sa atong Davao City — Mandug Campus, mahimo ninyo silang kontakon direkta dinhi:\n\n• Email: mandug@theabbasorchard.edu.ph\n• Contact Number: 09175079077\n\nPila man ang edad sa inyong anak karon, o gusto ba mo mag-schedule og observation walkthrough sa Mandug campus?\n<!-- DISPATCH: {"campus": "Davao City - Mandug Campus", "to": "mandug@theabbasorchard.edu.ph", "subject": "Mandug Campus Admissions Inquiry (Bisaya)", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on Mandug campus."} -->`;
      }
      return `Good morning! For direct inquiries regarding our Davao City — Mandug Campus, you can reach the team directly here:\n\n• Email: mandug@theabbasorchard.edu.ph\n• Contact Number: 09175079077\n\nHow old is your child, or would you like us to connect you with our Mandug campus coordinator to schedule a morning observation walkthrough?\n<!-- DISPATCH: {"campus": "Davao City - Mandug Campus", "to": "mandug@theabbasorchard.edu.ph", "subject": "Mandug Campus Admissions Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on Davao Mandug campus."} -->`;
    }
    if (isBisaya) {
      return `Nalipay mi sa inyong interes sa atong Davao City Campuses! 🌱\n\nSa Davao, naa tay duha ka prepared environments para sa inyong anak:\n1. Obrero Campus: Infant Community (14 mos–3 yrs), Casa (3–6 yrs), ug Lower & Upper Elementary (6–12 yrs).\n   📞 09175079990 | 📧 obrero@theabbasorchard.edu.ph\n2. Mandug Campus: Elementary ug Erdkinder Adolescent programs.\n   📞 09175079077 | 📧 mandug@theabbasorchard.edu.ph\n\nPila man ang edad sa inyong anak karon, o gusto ba mo mag-schedule og observation tour sa Davao campus?\n<!-- DISPATCH: {"campus": "Davao City - Obrero & Mandug", "to": "obrero@theabbasorchard.edu.ph", "subject": "Davao Campus Admissions Inquiry (Bisaya)", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on Davao campuses."} -->`;
    }
    return `We are delighted by your interest in our Davao City Campuses! 🌱\n\nIn Davao City, we operate two authentic Montessori prepared environments:\n1. Obrero Campus: Infant Community (14 mos – 3 yrs), Casa dei Bambini (3 – 6 yrs), and Lower & Upper Elementary (6 – 12 yrs).\n   📞 09175079990 | 📧 obrero@theabbasorchard.edu.ph\n2. Mandug Campus: Elementary and Erdkinder Adolescent environments.\n   📞 09175079077 | 📧 mandug@theabbasorchard.edu.ph\n\nHow old is your child, or would you like me to connect you with our Davao admissions coordinator to book a morning observation walkthrough?\n<!-- DISPATCH: {"campus": "Davao City - Obrero & Mandug", "to": "obrero@theabbasorchard.edu.ph", "subject": "Davao Campus Admissions Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on Davao City campuses."} -->`;
  }

  if (isCdo) {
    if (isBisaya) {
      return `Maayong adlaw! Ang atong **Cagayan de Oro — Alwana Campus** nagtanyag sa authentic AMI Montessori environments: 🌱\n• **Infant Community:** 14 mos – 3 yrs\n• **Casa dei Bambini:** 3 – 6 yrs\n• **Elementary:** 6 – 12 yrs\n\n📍 *Address:* Alwana Business Park, Cugman, Cagayan de Oro City\n📞 *Direct Line:* (0917) 707 2668\n📧 *Email:* **alwana@theabbasorchard.edu.ph**\n\nPila man ang edad sa inyong anak, o gusto ba ninyo mag-schedule og weekday morning classroom observation walkthrough sa Alwana?\n<!-- DISPATCH: {"campus": "Cagayan de Oro - Alwana", "to": "alwana@theabbasorchard.edu.ph", "subject": "CDO Alwana Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on CDO Alwana campus."} -->`;
    }
    return `Our **Cagayan de Oro — Alwana Campus** offers authentic AMI Montessori environments:\n• **Infant Community:** 14 mos – 3 yrs\n• **Casa dei Bambini:** 3 – 6 yrs\n• **Elementary:** 6 – 12 yrs\n\n📍 *Address:* Alwana Business Park, Cugman, Cagayan de Oro City\n📞 *Direct Line:* (0917) 707 2668\n📧 *Coordinator:* **alwana@theabbasorchard.edu.ph**\n\nHow old is your child, or would you like to schedule a morning Montessori observation walkthrough at our Alwana campus?\n<!-- DISPATCH: {"campus": "Cagayan de Oro - Alwana", "to": "alwana@theabbasorchard.edu.ph", "subject": "CDO Alwana Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on CDO Alwana campus."} -->`;
  }

  if (isBukidnon) {
    if (isBisaya) {
      return `Maayong adlaw! Oo, naa gyud kitay high school boarding sa **The Abba's Orchard Bukidnon — La Granja Estates** (Baungon, Bukidnon). 🌱\n\n• **Age Requirement:** Para kini sa mga estudyante gikan sa **12 hangtod 18 anyos** (Grades 7 hangtod 12 / Junior & Senior High).\n• **Erdkinder Program:** Gihiusa niini ang academic rigor, organic agriculture, animal stewardship, ug pagdumala sa land-based micro-economy.\n\n📍 *Address:* La Granja Estates, Pualas, Baungon, Bukidnon\n📞 *Direct Line:* (0917) 508 2668\n📧 *Coordinator:* **lagranja@theabbasorchard.edu.ph**\n\nPila na man ang edad sa inyong anak karon, ug gusto ba mo mag-schedule og weekend farm observation visit sa Bukidnon?\n<!-- DISPATCH: {"campus": "Bukidnon - La Granja Estates", "to": "lagranja@theabbasorchard.edu.ph", "subject": "Bukidnon Farm Boarding Inquiry (Bisaya)", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on Bukidnon La Granja farm boarding (Bisaya)."} -->`;
    }
    return `🌾 **The Abba's Orchard Bukidnon — La Granja Estates:**\nLa Granja is our flagship **Erdkinder Farm Boarding Campus** in Baungon, Bukidnon. Combining Dr. Maria Montessori's adolescent pedagogy with academic rigor, organic agriculture, animal stewardship, and community living.\n\n**Programs Offered & Age Requirements:**\n• Infant Community (14 mos – 3 yrs)\n• Casa (3 – 6 yrs)\n• Elementary (6 – 12 yrs)\n• Erdkinder Adolescent Boarding (**Ages 12 – 18 yrs** / Junior & Senior High / Grades 7–12)\n\n📍 *Address:* La Granja Estates, Pualas, Baungon, Bukidnon\n📞 *Direct Line:* (0917) 508 2668\n📧 *Coordinator:* **lagranja@theabbasorchard.edu.ph**\n\nWould you like to schedule a weekend farm tour or receive the adolescent boarding admissions checklist?\n<!-- DISPATCH: {"campus": "Bukidnon - La Granja Estates", "to": "lagranja@theabbasorchard.edu.ph", "subject": "Bukidnon Farm Boarding Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on Bukidnon La Granja farm boarding."} -->`;
  }

  if (isCebu) {
    return `🌴 **The Abba's Orchard — Cebu Campuses (Magsaysay & Tandang Sora):**\nOur Cebu flagship campus provides authentic AMI Montessori environments:\n• Infant Community (14 mos – 3 yrs)\n• Casa dei Bambini (3 – 6 yrs)\n• Elementary (6 – 12 yrs)\n\n📍 *Address:* Magsaysay St. / Tandang Sora, Cebu City\n📞 *Direct Line:* (0917) 321 2668\n📧 *Campus Coordinator:* **cebu@theabbasorchard.edu.ph**\n\nWould you like to schedule a morning Montessori observation walkthrough at our Cebu campus?\n<!-- DISPATCH: {"campus": "Cebu City - Magsaysay & Tandang Sora", "to": "cebu@theabbasorchard.edu.ph", "subject": "Cebu Campus Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on Cebu campuses."} -->`;
  }

  if (isIloilo) {
    return `🌴 **The Abba's Orchard — Iloilo Campus (Sta. Barbara Heights):**\nOur Western Visayas campus offers complete AMI Montessori environments:\n• Casa dei Bambini (3 – 6 yrs)\n• Lower & Upper Elementary (6 – 12 yrs)\n\n📍 *Address:* Sta. Barbara Heights, Iloilo\n📞 *Direct Line:* (0917) 322 2668\n📧 *Campus Coordinator:* **iloilo@theabbasorchard.edu.ph**\n\nHow old is your child, and would you like to schedule an observation walkthrough in Iloilo?\n<!-- DISPATCH: {"campus": "Iloilo - Sta. Barbara Heights", "to": "iloilo@theabbasorchard.edu.ph", "subject": "Iloilo Campus Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on Iloilo campus."} -->`;
  }

  if (isBgc) {
    return `🏙️ **The Abba's Orchard — Taguig BGC McKinley Hill Campus:**\nLocated in McKinley Hill, Fort Bonifacio, Taguig City:\n• Infant Community (14 mos – 3 yrs)\n• Casa dei Bambini (3 – 6 yrs)\n• Elementary (6 – 12 yrs)\n\n📍 *Address:* McKinley Hill, Fort Bonifacio, Taguig City\n📞 *Direct Line:* (0917) 854 2668\n📧 *Campus Coordinator:* **mckinleyhill@theabbasorchard.edu.ph**\n\nWould you like to book a weekday morning classroom observation walkthrough at BGC McKinley Hill?\n<!-- DISPATCH: {"campus": "Taguig - BGC McKinley Hill", "to": "mckinleyhill@theabbasorchard.edu.ph", "subject": "BGC McKinley Hill Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on BGC McKinley Hill campus."} -->`;
  }

  if (isBayani) {
    return `🏙️ **The Abba's Orchard — Taguig Bayani Road Campus:**\nConveniently located along Bayani Road, AFPOVAI, Taguig City:\n• Casa dei Bambini (3 – 6 yrs)\n• Elementary (6 – 12 yrs)\n\n📍 *Address:* Bayani Road, AFPOVAI Phase 4, Taguig City\n📞 *Direct Line:* (0917) 854 2669\n📧 *Campus Coordinator:* **bayani@theabbasorchard.edu.ph**\n\nHow old is your child, or would you like to visit our Bayani Road campus for an observation tour?\n<!-- DISPATCH: {"campus": "Taguig - Bayani Road", "to": "bayani@theabbasorchard.edu.ph", "subject": "Taguig Bayani Road Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on Bayani Road campus."} -->`;
  }

  if (isAlabang) {
    return `🏙️ **The Abba's Orchard — Muntinlupa Alabang Campus (Filinvest City):**\nServing southern Metro Manila in Filinvest City, Alabang:\n• Infant Community (14 mos – 3 yrs)\n• Casa dei Bambini (3 – 6 yrs)\n• Elementary (6 – 12 yrs)\n\n📍 *Address:* Civic Prime Bldg, Filinvest City, Alabang, Muntinlupa\n📞 *Direct Line:* (0917) 855 2668\n📧 *Campus Coordinator:* **alabang@theabbasorchard.edu.ph**\n\nWould you like us to schedule a morning classroom observation walkthrough at Alabang?\n<!-- DISPATCH: {"campus": "Muntinlupa - Alabang", "to": "alabang@theabbasorchard.edu.ph", "subject": "Alabang Campus Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on Alabang campus."} -->`;
  }

  if (isGreenhills) {
    return `🏙️ **The Abba's Orchard — Mandaluyong Greenhills Campus:**\nConveniently located near Greenhills / Wack-Wack, Mandaluyong:\n• Infant Community (14 mos – 3 yrs)\n• Casa dei Bambini (3 – 6 yrs)\n• Elementary (6 – 12 yrs)\n\n📍 *Address:* Ortigas Ave / Greenhills area, Mandaluyong City\n📞 *Direct Line:* (0917) 856 2668\n📧 *Campus Coordinator:* **greenhills@theabbasorchard.edu.ph**\n\nHow old is your child, and would you like to receive the Greenhills admissions schedule?\n<!-- DISPATCH: {"campus": "Mandaluyong - Greenhills", "to": "greenhills@theabbasorchard.edu.ph", "subject": "Greenhills Campus Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on Greenhills campus."} -->`;
  }

  if (isAntipolo) {
    return `🌿 **The Abba's Orchard — Antipolo City Campus (Taktak Road):**\nSurrounded by nature along Taktak Road, Antipolo City:\n• Infant Community (14 mos – 3 yrs)\n• Casa dei Bambini (3 – 6 yrs)\n• Elementary (6 – 12 yrs)\n\n📍 *Address:* Daang Bakal / Taktak Road, Antipolo City\n📞 *Direct Line:* (0917) 857 2668\n📧 *Campus Coordinator:* **antipolo@theabbasorchard.edu.ph**\n\nWould you like to book a weekday morning observation walkthrough at our Antipolo campus?\n<!-- DISPATCH: {"campus": "Antipolo City - Taktak Road", "to": "antipolo@theabbasorchard.edu.ph", "subject": "Antipolo Campus Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on Antipolo campus."} -->`;
  }

  if (isQc) {
    return `🏙️ **The Abba's Orchard — Quezon City Campus (Calle Industria / Bridgetowne):**\nLocated at Bridgetowne / Calle Industria, Quezon City:\n• Infant Community (14 mos – 3 yrs)\n• Casa dei Bambini (3 – 6 yrs)\n• Elementary (6 – 12 yrs)\n\n📍 *Address:* Calle Industria, Bagumbayan (near Bridgetowne), Quezon City\n📞 *Direct Line:* (0917) 858 2668\n📧 *Campus Coordinator:* **calleindustria@theabbasorchard.edu.ph**\n\nHow old is your child, and would you like to schedule a morning walkthrough in Quezon City?\n<!-- DISPATCH: {"campus": "Quezon City - Calle Industria", "to": "calleindustria@theabbasorchard.edu.ph", "subject": "Quezon City Campus Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on QC Calle Industria campus."} -->`;
  }

  if (isLaguna) {
    return `🌿 **The Abba's Orchard — Laguna Campus (Carmelray Canlubang):**\nLocated in Carmelray Industrial Park, Canlubang, Laguna:\n• Casa dei Bambini (3 – 6 yrs)\n• Elementary (6 – 12 yrs)\n\n📍 *Address:* Carmelray Industrial Park 1, Canlubang, Calamba, Laguna\n📞 *Direct Line:* (0917) 859 2668\n📧 *Campus Coordinator:* **carmelray@theabbasorchard.edu.ph**\n\nWould you like to schedule a morning Montessori walkthrough at Carmelray Laguna?\n<!-- DISPATCH: {"campus": "Canlubang - Carmelray Laguna", "to": "carmelray@theabbasorchard.edu.ph", "subject": "Laguna Campus Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on Laguna Carmelray campus."} -->`;
  }

  // --------------------------------------------------------------------------
  // INTENT 11: Programs Overview
  // --------------------------------------------------------------------------
  if (lower.includes('grade') || lower.includes('level') || lower.includes('offer') || lower.includes('program') || lower.includes('curriculum')) {
    return `At **The Abba's Orchard School**, we follow authentic Association Montessori Internationale (AMI) pedagogical planes of development from infancy through adolescence:\n\n1. **Infant Community (14 months – 3 years):** Toddler environment fostering functional independence, language acquisition, and coordinated movement.\n2. **Casa dei Bambini (3 – 6 years / Pre-School & Kindergarten):** Practical Life, Sensorial, Language, Mathematics, and Cultural subjects.\n3. **Elementary (6 – 12 years / Lower & Upper Elementary):** Cosmic Education fostering collaborative research, moral development, critical thinking, and broad intellectual curiosity.\n4. **Erdkinder Adolescent Program (12 – 18 years / Junior & Senior High):** Offered at our Bukidnon La Granja farm campus with boarding, combining academic rigor with real-world land stewardship and student-run micro-economies.\n\nWhich grade level or campus are you inquiring about for your child?\n<!-- DISPATCH: {"campus": "Central Admissions", "to": "admissions@theabbasorchard.edu.ph", "subject": "Grade Levels & Programs Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Inquiry on offered grade levels."} -->`;
  }

  // Intelligent Context-Retaining Catch-All
  const isDirectlyAboutCurrentCampus = currentText && campusInfo && campusInfo.name !== "The Abba's Orchard Central Admissions" && lower.includes(campusInfo.name.toLowerCase().split(' ')[0].toLowerCase());
  if (isDirectlyAboutCurrentCampus && campusInfo && campusInfo.name !== "The Abba's Orchard Central Admissions") {
    if (isBisaya) {
      return `Nakasabot ko nga nag-inquire kamo mahitungod sa **${campusInfo.name}**. 🌿\n\nAron matabangan kamo sa labing maayong paagi, unsa man ang inyong gusto nga buhaton karon?\n\n1. 📅 **Pag-book og Morning Observation Walkthrough** (Lunes hangtod Biyernes, 8:30 AM – 11:00 AM)\n2. 💰 **Pagkuha sa SY 2026–2027 Tuition Fee Breakdown** (I-share lang ang edad o grade level sa inyong anak)\n3. 📋 **Listahan sa Admissions Requirements & Enrollment Process**\n4. 📞 **Direktang Pakig-istorya sa Campus Coordinator** (**${campusInfo.phone}** | **${campusInfo.email}**)\n\nIsulti lang kanako kung asa niini ang inyong gusto unahon!`;
    }
    if (isTagalog) {
      return `Nauunawaan ko po na nagtatanong kayo patungkol sa aming **${campusInfo.name}**. 🌿\n\nUpang lubos po namin kayong matulungan, alin po sa mga sumusunod ang nais ninyong malaman o simulan?\n\n1. 📅 **Mag-book ng Morning Observation Walkthrough** (Lunes hanggang Biyernes, 8:30 AM – 11:00 AM)\n2. 💰 **Humingi ng Official SY 2026–2027 Tuition Breakdown** (Ibahagi lamang po ang edad o grade level ng inyong anak)\n3. 📋 **Alamin ang Admissions Requirements & Step-by-Step Enrollment**\n4. 📞 **Direktang Kumausap sa Campus Coordinator** (**${campusInfo.phone}** | **${campusInfo.email}**)\n\nSabihin lamang po ninyo kung alin ang nais ninyong unahin!`;
    }
    return `I understand you are inquiring regarding our **${campusInfo.name}**. 🌿\n\nTo assist your family best, which of the following would you like to explore next?\n\n1. 📅 **Schedule a Morning Observation Walkthrough** (Monday to Friday, 8:30 AM – 11:00 AM)\n2. 💰 **Receive the Official SY 2026–2027 Tuition Fee Breakdown** (Simply share your child's age or target grade level)\n3. 📋 **Review the Admissions Requirements Checklist & Process**\n4. 📞 **Connect Directly with the Campus Coordinator** (**${campusInfo.phone}** | **${campusInfo.email}**)\n\nPlease let me know what you would like to do next!`;
  }

  if (isBisaya) {
    return `Daghang salamat sa inyong mensahe! Mahitungod sa inyong inquiry: *" ${currentText} "* — andam mi motabang ninyo sa admissions, tuition details, o observation tour sa atong mga campuses (sama sa Davao, CDO Alwana, Bukidnon La Granja, Cebu, ug Manila).\n\nUnsa nga specific nga detalye o campus ang inyong gustong masayran?\n<!-- DISPATCH: {"campus": "Central Admissions", "to": "admissions@theabbasorchard.edu.ph", "subject": "General Inquiry (Bisaya)", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Parent asked: ${currentText}"} -->`;
  }

  if (isTagalog) {
    return `Maraming salamat po sa inyong mensahe! Tungkol po sa inyong inquiry: *" ${currentText} "* — narito po kami upang tumulong sa inyo sa admissions, breakdown ng tuition, o pag-book ng campus tour sa alinman sa aming 15+ campuses nationwide.\n\nMay partikular po ba kayong campus o edad ng bata na nais malaman?\n<!-- DISPATCH: {"campus": "Central Admissions", "to": "admissions@theabbasorchard.edu.ph", "subject": "General Inquiry (Tagalog)", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Parent asked: ${currentText}"} -->`;
  }

  return `Thank you for contacting **The Abba's Orchard School**, the premier Association Montessori Internationale (AMI) school network in the Philippines. 🌿\n\nWe operate 15+ campuses nationwide across Luzon, Visayas, and Mindanao. How may I assist your family today with admissions, campus tours, or program information?\n<!-- DISPATCH: {"campus": "Central Admissions", "to": "admissions@theabbasorchard.edu.ph", "subject": "General Inquiry", "parentName": "Prospective Parent", "parentContact": "Captured via AI Assistant", "details": "Parent asked: ${currentText}"} -->`;
}
module.exports = { generateAIResponse, generateFallbackResponse, ABBAS_SYSTEM_PROMPT };
