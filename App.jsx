import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════════
// TENSION LAB v5b — 2000s Frutiger Aero Edition
// Characters + Aurora + Glass + Life
// ═══════════════════════════════════════════════════════════════

// ── Characters: each mode has a guide ────────────────────────

const CHARACTERS = {
  decode: { emoji: "🔮", name: "Oracle", color: "#BF5AF2", desc: "Sees what's underneath" },
  translate: { emoji: "🎭", name: "Cipher", color: "#FF9F0A", desc: "Says without saying" },
  proxy: { emoji: "🪞", name: "Mirror", color: "#5ED4C8", desc: "Reflects the hidden" },
  rewrite: { emoji: "✨", name: "Spark", color: "#FF6B6B", desc: "Turns flat to electric" },
  diagnose: { emoji: "🔬", name: "Scalpel", color: "#FF453A", desc: "Finds where it died" },
  spar: { emoji: "⚡", name: "Live Wire", color: "#43e97b", desc: "Practice in real time" },
};

// ── Data ─────────────────────────────────────────────────────

const DECODES = [
  {
    id: 1, title: "The Coffee Offer", context: "End of a first date. Walking to cars.",
    beats: [
      { speaker: "A", text: "This was fun." },
      { speaker: "B", text: "Yeah, it really was." },
      { speaker: "A", text: "...so, I know a place that does really good espresso." },
      { speaker: "B", text: "It's kind of late for coffee though, right?" },
      { speaker: "A", text: "Yeah. Yeah, you're right. Some other time." },
      { speaker: "B", text: "...I mean, I don't have work tomorrow." },
    ],
    question: "What's the actual conversation here?",
    options: [
      { id: "coffee", text: "They're trying to decide whether to get coffee" },
      { id: "extend", text: "They're negotiating whether the date continues without either having to say 'I don't want this to end'" },
      { id: "polite", text: "B is being polite by initially declining" },
      { id: "indecisive", text: "B is indecisive about caffeine late at night" },
    ],
    best: "extend",
    breakdown: "Nobody is talking about coffee. The espresso is a vehicle — A is really saying 'I don't want this to end yet' without the vulnerability of saying that directly. B's 'it's kind of late' is a soft test — are you going to fight for this or accept the easy out? When A backs off, B reverses because the REAL answer was always yes, but they wanted to see A put themselves out there first. 'I don't have work tomorrow' is NOT about their schedule. It's 'I want to stay out with you. Ask me again.'",
  },
  {
    id: 2, title: "The Jacket", context: "Party. Late evening. Standing outside.",
    beats: [
      { speaker: "A", text: "It's freezing out here." },
      { speaker: "B", text: "Yeah? You should've brought a jacket." },
      { speaker: "A", text: "[laughs] Wow. Helpful." },
      { speaker: "B", text: "[takes off jacket, puts it around A's shoulders without saying anything]" },
      { speaker: "A", text: "...you didn't have to do that." },
      { speaker: "B", text: "I know." },
    ],
    question: "B's tease followed by giving the jacket — what's happening?",
    options: [
      { id: "mixed", text: "B is giving mixed signals" },
      { id: "play", text: "Words say 'I don't care' while the action says 'I do' — contradiction IS the tension" },
      { id: "cold", text: "B realized A was actually cold and felt bad" },
      { id: "show", text: "B is showing off" },
    ],
    best: "play",
    breakdown: "Subtext through CONTRADICTION between words and actions. The tease creates a tiny moment of uncertainty. Then the intimate gesture — physically putting the jacket on someone — says everything the words didn't. A's 'you didn't have to' acknowledges the gesture underneath. B's 'I know' means: 'I did it because I wanted to, not because you asked.' Desire communicated through action and two syllables.",
  },
  {
    id: 3, title: "The Song", context: "Two friends. One has feelings. Kitchen at a house party.",
    beats: [
      { speaker: "A", text: "Oh wait — I love this song. Turn it up." },
      { speaker: "B", text: "[turns it up] This is the one you played in the car that time." },
      { speaker: "A", text: "You remember that?" },
      { speaker: "B", text: "I remember everything about that drive." },
      { speaker: "A", text: "..." },
      { speaker: "B", text: "...what? It was a good playlist." },
    ],
    question: "What happened in the silence after B's line about the drive?",
    options: [
      { id: "awkward", text: "It got awkward and B had to save face" },
      { id: "reveal", text: "B accidentally said something too real, both felt it, and B retreated to safe ground" },
      { id: "nothing", text: "B just has a good memory for music" },
      { id: "flirt", text: "B is intentionally being smooth" },
    ],
    best: "reveal",
    breakdown: "'I remember everything about that drive' means EVERYTHING when said quietly to someone you have feelings for. The retreat to 'it was a good playlist' is subtext damage control — plausible deniability. B is saying 'I can make that about the music if you need me to. But we both know.' The deflection PROVES they know what they just said was heavy.",
  },
  {
    id: 4, title: "The Work Thing", context: "Coworkers who've been getting closer. Friday evening.",
    beats: [
      { speaker: "A", text: "Okay, I'm done. This week destroyed me." },
      { speaker: "B", text: "Same. I need food. Badly." },
      { speaker: "A", text: "There's that place downstairs. Want to grab something?" },
      { speaker: "B", text: "From the place downstairs? Or." },
      { speaker: "A", text: "...or?" },
      { speaker: "B", text: "[shrugs] I mean, there's also the ramen place on 5th. If you're not in a rush." },
    ],
    question: "What did B's trailing 'Or.' actually do?",
    options: [
      { id: "options", text: "B just thought of a better restaurant" },
      { id: "probe", text: "B opened a door without walking through it — testing whether A wants quick or something more" },
      { id: "indifferent", text: "B doesn't care where they eat" },
      { id: "suggest", text: "B is being specific about preferences" },
    ],
    best: "probe",
    breakdown: "Two letters and a period doing massive work. Downstairs is quick, casual, coworker-safe. Somewhere farther away upgrades this from 'grabbing food because we're hungry' to 'choosing to spend our Friday evening together.' 'If you're not in a rush' is the real question: are you going home, or do you want to be here with me?",
  },
  {
    id: 5, title: "The Ex Mention", context: "Date going well. Someone's phone buzzes.",
    beats: [
      { speaker: "A", text: "[glances at phone, puts it away] Sorry. What were you saying?" },
      { speaker: "B", text: "All good. ...everything okay?" },
      { speaker: "A", text: "Yeah, just my ex being my ex." },
      { speaker: "B", text: "Ah." },
      { speaker: "A", text: "[pause] It's not... we're not— it's fully done." },
      { speaker: "B", text: "I didn't ask." },
    ],
    question: "B's 'I didn't ask' — what's underneath?",
    options: [
      { id: "chill", text: "B genuinely doesn't care" },
      { id: "layers", text: "'I noticed you felt the need to clarify. That tells me something. And I'm choosing not to dig.'" },
      { id: "bothered", text: "B is annoyed and being passive-aggressive" },
      { id: "cool", text: "B is being performatively unbothered" },
    ],
    best: "layers",
    breakdown: "A unpromptedly reassured B ('it's fully done') which means they know the ex text is charged. B's 'I didn't ask' is layered. Surface: 'you don't owe me an explanation.' Underneath: 'the fact that you gave one is interesting.' Deeper: 'I see everything and I'm not threatened.' Power move disguised as indifference.",
  },
  {
    id: 6, title: "The Photo", context: "Texting. Been on two dates. Late evening.",
    beats: [
      { speaker: "A", text: "[sends photo of badly attempted recipe] Don't judge me." },
      { speaker: "B", text: "Oh no. What was this supposed to be." },
      { speaker: "A", text: "Pad thai. I followed the recipe and everything." },
      { speaker: "B", text: "That's not pad thai. That's a crime scene." },
      { speaker: "A", text: "Okay well when are you going to teach me then" },
      { speaker: "B", text: "Thursday works." },
    ],
    question: "A sent a photo of bad cooking. What was the real message?",
    options: [
      { id: "funny", text: "A wanted to make B laugh" },
      { id: "thinking", text: "'I'm thinking about you tonight' and 'I want to see you again' — through a cooking photo" },
      { id: "cook", text: "A genuinely needs cooking help" },
      { id: "casual", text: "A is keeping things casual" },
    ],
    best: "thinking",
    breakdown: "Nobody sends a photo of their failed dinner to someone they don't want to hear from. It says: 'I'm home alone, I'm thinking about you, I'm creating an excuse for contact.' 'When are you going to teach me' is a date invitation framed as a consequence, not a declaration. B's 'Thursday works' skips ambiguity and just commits. The entire date was created through a cooking photo and zero direct statements of interest.",
  },
];

const TRANSLATES = [
  {
    id: 1, intent: "I want to see you again", context: "End of a great first date.",
    bad: "I'd really love to see you again. When are you free?",
    badWhy: "Not terrible, but all on the table. No tension, no space for them to lean in.",
    levels: [
      { label: "Indirect", text: "Hey, you have to try this place I was telling you about. That's non-negotiable.", why: "Referencing a shared moment, creating a plan about a THING not your feelings. 'Non-negotiable' is playful confidence. The subtext is 'I want to see you' but you never say it." },
      { label: "Even lighter", text: "[texting next day] okay so I looked it up and I was right about the director. you owe me.", why: "Continuing a thread as if the connection is a given. 'You owe me' implies future contact. The fact you looked it up says 'I was thinking about our conversation.'" },
      { label: "Pure subtext", text: "[putting on your coat] ...this was actually not terrible.", why: "Understatement that implies the opposite. They know 'not terrible' means 'really good.' The gap between what you said and what you mean is where the tension lives." },
    ],
  },
  {
    id: 2, intent: "I'm attracted to you", context: "You've been talking for a while. There's a vibe.",
    bad: "I think you're really attractive. I'm glad we're talking.",
    badWhy: "Kills the tension because the unspoken thing is now spoken. The mystery of 'do they like me?' is what creates charge.",
    levels: [
      { label: "Indirect", text: "[they say something funny] ...okay, you're kind of a problem.", why: "'A problem' implies they're disrupting your composure without specifying how. That ambiguity IS the attraction." },
      { label: "Even lighter", text: "[hold eye contact one beat longer than normal, then look away]", why: "Zero words. The held eye contact says 'I see you.' Looking away says 'I'm not going to make this weird.' Two seconds, more than a paragraph could." },
      { label: "Pure subtext", text: "You keep doing this thing where... never mind.", why: "You START to name what you notice, then pull back. Now they're fixated on what you didn't say." },
    ],
  },
  {
    id: 3, intent: "I'm not over it yet", context: "Friend asks how you're doing after a breakup.",
    bad: "Honestly I'm still really messed up about it.",
    badWhy: "Sometimes directness is right. But subtext lets you say it sideways if you're not ready for that conversation.",
    levels: [
      { label: "Indirect", text: "I'm good. [pause] Getting there. [changes subject]", why: "The correction from 'good' to 'getting there' reveals the truth without demanding engagement." },
      { label: "Even lighter", text: "[they mention a restaurant] Oh. [beat] Yeah, that place is great.", why: "The tiny pause says 'that place is connected to a memory.' You don't explain. The hesitation IS the communication." },
      { label: "Pure subtext", text: "[looking at phone, puts it face-down] What were you saying? Sorry.", why: "Anyone paying attention reads the whole story without a single word about the ex." },
    ],
  },
  {
    id: 4, intent: "I want you to stay", context: "They say they should probably head out.",
    bad: "No, don't go! Stay a while longer.",
    badWhy: "Needy. No space for them to WANT to stay. You've made it about your want, not their pull.",
    levels: [
      { label: "Indirect", text: "Alright. [doesn't move, doesn't reach for the check]", why: "Verbal compliance + physical stillness says 'the door is open for you to change your mind.'" },
      { label: "Even lighter", text: "Yeah, it is getting late. [seamlessly starts a new story]", why: "You agreed with their exit, then made staying more interesting than leaving." },
      { label: "Pure subtext", text: "[looks at them, half-smiles] ...drive safe.", why: "'Drive safe' is understated care that hits people in the car on the way home." },
    ],
  },
  {
    id: 5, intent: "Something feels off about you", context: "Someone's story doesn't add up. Social setting.",
    bad: "That doesn't make sense. Are you lying?",
    badWhy: "Direct accusation makes YOU the aggressor. They'll deny regardless.",
    levels: [
      { label: "Indirect", text: "Huh. [pause] That's interesting. [doesn't follow up]", why: "The absence of a follow-up IS the message. You normally ask questions. Not asking says 'I don't buy this.'" },
      { label: "Even lighter", text: "Wait, I thought you said [detail]? Or am I misremembering?", why: "Puts the contradiction on the table wrapped in self-doubt. Forces them to address it without accusation." },
      { label: "Pure subtext", text: "[steady eye contact, slight smile, say nothing for 3 seconds]", why: "Silence after a suspicious statement is devastating. Most people rush to fill the gap — often with the truth." },
    ],
  },
];

const PROXIES = [
  {
    id: 1, title: "The Movie Debate", context: "Third date. Walking home after a movie.",
    surface_topic: "Whether the character made the right choice.",
    real_topic: "Are you someone who'd burn your life down for something uncertain?",
    conversation: [
      { speaker: "A", text: "I can't believe he just left everything.", subtext: "I need stability. I need to know you won't disappear." },
      { speaker: "B", text: "Yeah but he wasn't happy. Staying would've been worse.", subtext: "I value freedom over security." },
      { speaker: "A", text: "But his partner didn't even know.", subtext: "Would YOU leave someone without warning?" },
      { speaker: "B", text: "Sometimes you can't explain until you're on the other side.", subtext: "I've done something like this before." },
      { speaker: "A", text: "...I just think there's a version where you don't burn everything down.", subtext: "I'm drawn to you but this scares me." },
      { speaker: "B", text: "[quiet] Maybe. [pause] Did you like the ending though?", subtext: "I heard the worry. Changing the temperature." },
    ],
    breakdown: "Every opinion is really about themselves. A is asking 'are you stable?' B is saying 'I need freedom.' Neither realizes they're negotiating compatibility through a fictional character.",
  },
  {
    id: 2, title: "The Restaurant Choice", context: "Couple, few months in. Deciding dinner.",
    surface_topic: "Thai vs. Italian.",
    real_topic: "Who leads, who compromises, does this work.",
    conversation: [
      { speaker: "A", text: "I could do Thai.", subtext: "Ball's in your court." },
      { speaker: "B", text: "We always do Thai.", subtext: "You never decide. I'm tired of carrying this." },
      { speaker: "A", text: "...okay. What do you want then?", subtext: "I can tell this isn't about food." },
      { speaker: "B", text: "I just want you to pick something for once.", subtext: "Show me you care enough to have an opinion." },
      { speaker: "A", text: "[pause] ...let's do Italian. That place on 7th.", subtext: "I hear you. I'll try." },
    ],
    breakdown: "B's 'we always do Thai' is about a PATTERN, not a preference. A's 'let's do Italian, that place on 7th' — the specificity — resolves the relationship question, not the dinner question.",
  },
  {
    id: 3, title: "The Playlist", context: "Car ride. Early dating. One driving, one DJing.",
    surface_topic: "What music to play.",
    real_topic: "How much of myself do I reveal to you?",
    conversation: [
      { speaker: "A", text: "Your aux. Show me what you've got.", subtext: "Your music will tell me who you actually are." },
      { speaker: "B", text: "[plays something safe and mainstream]", subtext: "Not ready to show the real stuff yet." },
      { speaker: "A", text: "This is good but like... what do you actually listen to?", subtext: "I can tell you're curating. I want the real version." },
      { speaker: "B", text: "[laughs, hesitates, plays something weird and personal]", subtext: "Okay. Here's a piece of me I don't usually share." },
      { speaker: "A", text: "[listens in silence] ...yeah. I like this.", subtext: "I see you. And I'm not judging." },
    ],
    breakdown: "The aux cord is a trust exercise. The safe pick is self-protection. The pushback is an invitation to drop the performance. The silence after the vulnerable pick is the best possible response — it just accepts it.",
  },
];

const REWRITES = [
  { id: 1, flat: "I had a really good time tonight.", context: "End of date, texting afterward.", challenge: "Say this without saying it. What text communicates 'I had a good time' through implication?", hints: ["Reference something specific from the date","Continue a thread as if seeing them again is a given","What would 30% of the words sound like?"] },
  { id: 2, flat: "I work in marketing.", context: "Someone asks what you do.", challenge: "Make them ask a second question. Create a gap they want to close.", hints: ["A specific scene instead of a job title","What were you doing at 2pm on Tuesday?","Interesting without trying to sound interesting"] },
  { id: 3, flat: "You look nice tonight.", context: "You want to compliment someone.", challenge: "Communicate that you notice them without a generic compliment.", hints: ["What specifically caught your attention?","Show you noticed rather than tell them","The three-word version"] },
  { id: 4, flat: "I'm doing well, thanks.", context: "Someone asks how you are.", challenge: "Most forgettable sentence alive. Make them actually want the answer.", hints: ["What if it implied a story?","What if your tone contradicted your words?","An honest-but-intriguing version"] },
  { id: 5, flat: "I miss you.", context: "Thinking about someone but 'I miss you' feels too much.", challenge: "Communicate this through a proxy. No 'miss' allowed.", hints: ["Something only meaningful with shared context","Reference something from last time together","Ask about something trivial that proves you were listening"] },
  { id: 6, flat: "I'm upset with you.", context: "Someone hurt you. Not ready for a confrontation.", challenge: "Communicate the temperature change without naming the emotion.", hints: ["What changes in your texting pattern?","Body language that words don't do","A one-sentence response that makes them think 'wait, are they okay?'"] },
  { id: 7, flat: "I like cooking.", context: "Getting to know someone, hobbies come up.", challenge: "Turn a hobby statement into a moment. Show, don't tell.", hints: ["A specific moment, not a category","What happened last time you cooked?","The version that accidentally reveals something personal"] },
  { id: 8, flat: "We should hang out sometime.", context: "You want to see someone. Making plans.", challenge: "This sentence kills more connections than anything. Make something actually happen.", hints: ["Specific day > 'sometime'","Activity > 'hang out'","Frame it as continuation of something you were talking about"] },
];

const DIAGNOSES = [
  { id: 1, title: "The Dead Interview", type: "dead", conversation: "A: What do you do?\nB: I'm in finance.\nA: Oh cool, do you like it?\nB: Yeah it's fine.\nA: Nice.", prompt: "Where exactly does this die, and what's the minimum fix?", insight: "It dies everywhere because nobody takes a risk. Both people are playing defense. A single specific follow-up ('Finance as in you love spreadsheets, or as in you wanted to understand how money works?') would crack it open." },
  { id: 2, title: "The Tension-Free Close", type: "dead", conversation: "A: You're really pretty.\nB: Aw thanks!\nA: Can I get your number?\nB: Sure!", prompt: "This 'worked' but has zero charge. The number leads nowhere. Why?", insight: "No story. No arc. A gave a generic compliment, B gave a generic response, A went transactional. B said yes because saying no is awkward, not because they felt something. That number sits in B's phone unanswered." },
  { id: 3, title: "The Full Answer", type: "dead", conversation: "A: What's the most spontaneous thing you've ever done?\nB: I booked a flight to Iceland on a whim. The northern lights were incredible. Stayed for a week.", prompt: "Great question, good story. What's wrong?", insight: "B answered completely. Nothing left to wonder about. Tension lives in gaps. 'I ended up in Iceland once with zero planning. Actually a wild story.' Now A is leaning in. Instead B wrapped it neatly and left nothing to pull on." },
  { id: 4, title: "The Line That Sounds Like a Line", type: "cringe", conversation: "You're dangerously close to being my type. I'm going to need you to say something weird so I can relax.", prompt: "This gets shared online as a 'great line.' Would it work face-to-face?", insight: "Has the STRUCTURE of good conversation — compliment-twist. But reads as rehearsed. It narrates its own cleverness. Natural version: [laughing at something they said] 'Alright, you need to stop being interesting. I came here to have a boring night.'" },
  { id: 5, title: "The Prophecy", type: "cringe", conversation: "There's a place I want to take you. You're not ready for it yet, but you will be.", prompt: "Why does this make people cringe even though the intention is correct?", insight: "Sounds like a villain monologue. 'You're not ready' presumes authority you haven't earned. Grounded version: 'I keep meaning to check out this place in [area]. You'd probably be into it.'" },
  { id: 6, title: "The Over-Narrated Move", type: "cringe", conversation: "You have this energy that's genuinely magnetic... which is honestly annoying because I was trying to play it cool tonight.", prompt: "Find the two problems. Then fix it.", insight: "1: 'magnetic energy' is generic flattery that could apply to anyone. 2: Narrating your own composure breaking IS the most composed thing you could do — it's performance, not vulnerability. Fix: 'You have good energy.' Said matter-of-fact. Move on." },
  { id: 7, title: "The Work Email", type: "dead", conversation: "Boss: Can you take a look at the Henderson deck?\nYou: Sure, when do you need it by?\nBoss: End of day would be great.\nYou: Sounds good.", prompt: "Not romance. Same principle. What's your boss NOT saying?", insight: "'Can you take a look' often means 'this needs significant work.' 'End of day' means 'I promised someone and I'm behind.' Reading subtext here: send a quick update at 2pm ('halfway through, better shape than expected'). That tells your boss: I'm on it, relax." },
  { id: 8, title: "The Friend Who's Not Fine", type: "dead", conversation: "You: Hey how's it going?\nFriend: Good! Busy but good.\nYou: Nice, same here\nFriend: Yeah\nYou: We should catch up soon\nFriend: Totally!", prompt: "Two people who care about each other exchanging nothing real.", insight: "'Busy but good' performs wellness. 'We should catch up' is a ritual both know means nothing. If you actually wanted to reach this person: 'Hey, genuinely — how are you doing?' Sometimes directness IS the subtext move." },
];

const SPAR_SCENARIOS = [
  { id: "coffee-end", title: "The Goodbye", setup: "Great first date. You're lingering outside. Nobody wants to leave.", opener: "Well... this was really nice." },
  { id: "loaded", title: "The Loaded Question", setup: "Someone you're seeing asks something clearly about more than the words.", opener: "So... are you talking to other people right now?" },
  { id: "proxy-fight", title: "The Proxy Fight", setup: "Your partner is upset but bringing it up through an unrelated complaint.", opener: "You said you'd clean the kitchen. It's been three days." },
  { id: "old-friend", title: "The Old Friend", setup: "Someone you used to have a thing with. Haven't spoken in over a year.", opener: "Oh my god. Hi. Wow. ...you look good." },
  { id: "unspoken", title: "The Unspoken Thing", setup: "Close friend. Something shifting. Neither has named it.", opener: "Is it weird that I always end up next to you at these things?" },
  { id: "job-exit", title: "The Exit Interview", setup: "Telling your boss you're leaving. Real reason is them.", opener: "So you're leaving us. I have to say, I'm surprised." },
  { id: "deflection", title: "The Deflector", setup: "Someone keeps turning conversation surface-level when it gets real.", opener: "Haha yeah anyway — so have you seen any good shows lately?" },
  { id: "slow-burn", title: "The Slow Burn", setup: "Third date. Your place. Watching something. The vibe is charged.", opener: "[twenty minutes in] ...I have no idea what's happening in this movie." },
  { id: "group-read", title: "The Group Read", setup: "Dinner party. Two people have unresolved tension. You're between them.", opener: "So how do you two know each other?" },
  { id: "vulnerability", title: "The Serious Moment", setup: "Playful all night. They suddenly share something real.", opener: "I almost didn't come tonight. It's been a rough couple weeks, honestly." },
];

// ── Styles & helpers ─────────────────────────────────────────

// What to tell someone when the AI doesn't answer. Never the server's own JSON.
function apiMessage(status, body) {
  if (status === 401 || status === 403) return "Anthropic didn't accept that key. Try again and you'll be asked for a new one.";
  if (status === 402 || (status === 400 && /credit balance/i.test(body))) return "The Anthropic account for this key is out of credit.";
  if (status === 429) return "Too many requests for this key right now. Wait a minute and try again.";
  if (status >= 500) return "Anthropic is busy or down. Wait a minute and try again.";
  return `Anthropic refused the request (error ${status}).`;
}

const glass = (strength = 0.15) => ({
  background: `linear-gradient(135deg, rgba(255,255,255,${strength}), rgba(255,255,255,${strength * 0.3}))`,
  backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
  border: `1px solid rgba(255,255,255,${strength + 0.05})`,
  borderRadius: 20,
  boxShadow: `0 8px 32px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,${strength + 0.1})`,
});

const BOKEH = Array.from({ length: 14 }, (_, i) => ({
  size: 6 + Math.random() * 24, left: Math.random() * 100,
  dur: 10 + Math.random() * 14, delay: -Math.random() * 20,
  key: i,
}));

function BG({ accent = "#667eea" }) {
  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, overflow: "hidden",
      background: "linear-gradient(135deg, #0d1b2a 0%, #1b2838 20%, #1a3a5c 40%, #1a4a5e 60%, #1e5a4a 80%, #1a3a2e 100%)" }}>
      {[
        { c: "#667eea", s: 500, t: "-10%", l: "-5%" },
        { c: "#764ba2", s: 600, t: "20%", r: "-10%" },
        { c: accent, s: 400, t: "50%", l: "50%" },
        { c: "#43e97b", s: 300, b: "-5%", l: "20%" },
      ].map((b, i) => (
        <div key={i} style={{
          position: "absolute", width: b.s, height: b.s, borderRadius: "50%",
          background: `radial-gradient(circle, ${b.c}40, transparent 70%)`,
          filter: "blur(80px)", opacity: 0.35,
          top: b.t, left: b.l, right: b.r, bottom: b.b,
          animation: `auroraFloat ${12 + i * 3}s ease-in-out infinite alternate`,
        }} />
      ))}
      {BOKEH.map(p => (
        <div key={p.key} style={{
          position: "absolute", width: p.size, height: p.size, borderRadius: "50%",
          background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3), rgba(255,255,255,0.03))",
          border: "1px solid rgba(255,255,255,0.08)",
          left: `${p.left}%`, bottom: "-5%",
          animation: `bokehFloat ${p.dur}s linear ${p.delay}s infinite`,
        }} />
      ))}
      <style>{`
        @keyframes auroraFloat { 0% { transform: translate(0,0) scale(1); } 100% { transform: translate(30px,-20px) scale(1.1); } }
        @keyframes bokehFloat { 0% { transform: translateY(110vh) scale(0.8); opacity: 0; } 10% { opacity: 0.7; } 90% { opacity: 0.7; } 100% { transform: translateY(-10vh) scale(1.2); opacity: 0; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
      `}</style>
    </div>
  );
}

function CharacterBadge({ char, size = "normal" }) {
  const sz = size === "large" ? 56 : 36;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size === "large" ? 14 : 8 }}>
      <div style={{
        width: sz, height: sz, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: size === "large" ? 28 : 18,
        background: `radial-gradient(circle at 35% 35%, ${char.color}44, ${char.color}11)`,
        border: `2px solid ${char.color}55`, boxShadow: `0 0 20px ${char.color}22`,
      }}>
        {char.emoji}
      </div>
      {size === "large" && (
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, color: "#fff" }}>{char.name}</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>{char.desc}</div>
        </div>
      )}
    </div>
  );
}

function GlassCard({ children, onClick, style = {} }) {
  return (
    <button onClick={onClick} style={{
      ...glass(0.12), padding: "14px 18px", cursor: "pointer",
      textAlign: "left", width: "100%", color: "#fff", transition: "all 0.2s",
      animation: "fadeIn 0.3s ease both", ...style,
    }}>
      {children}
    </button>
  );
}

// ── Mode views ───────────────────────────────────────────────

function DecodeView({ item, onBack }) {
  const ch = CHARACTERS.decode;
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);

  return (
    <div style={{ minHeight: "100vh", fontFamily: "'Nunito', sans-serif", color: "#fff", position: "relative" }}>
      <BG accent={ch.color} />
      <div style={{ position: "relative", zIndex: 1, maxWidth: 560, margin: "0 auto", padding: "16px 16px 80px" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontSize: 13, padding: 0, marginBottom: 16 }}>← back</button>
        <CharacterBadge char={ch} size="large" />
        <h2 style={{ fontSize: 22, fontWeight: 800, marginTop: 16, marginBottom: 4 }}>{item.title}</h2>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 20 }}>{item.context}</p>

        <div style={{ marginBottom: 24 }}>
          {item.beats.map((b, i) => (
            <div key={i} style={{
              ...glass(b.speaker === "A" ? 0.1 : 0.06),
              padding: "8px 14px", marginBottom: 4,
              marginLeft: b.speaker === "B" ? 36 : 0, maxWidth: "85%",
              borderRadius: b.speaker === "A" ? "16px 16px 16px 4px" : "16px 16px 4px 16px",
              animation: `fadeIn 0.3s ease ${i * 0.05}s both`,
            }}>
              <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", fontFamily: "monospace", fontWeight: 800, letterSpacing: 1 }}>{b.speaker}</span>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.85)", lineHeight: 1.55, marginTop: 1 }}>{b.text}</div>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>{item.question}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
          {item.options.map(o => (
            <button key={o.id} onClick={() => { setSelected(o.id); setRevealed(true); }} style={{
              ...glass(selected === o.id ? 0.25 : 0.1),
              padding: "10px 14px", textAlign: "left",
              borderColor: selected === o.id ? (o.id === item.best ? "#43e97b" : "#FF453A") : "rgba(255,255,255,0.1)",
              background: selected === o.id
                ? (o.id === item.best ? "rgba(67,233,123,0.12)" : "rgba(255,69,58,0.12)")
                : glass(0.08).background,
              cursor: revealed ? "default" : "pointer",
              fontSize: 13, color: "rgba(255,255,255,0.85)", lineHeight: 1.55,
              opacity: revealed && selected !== o.id && o.id !== item.best ? 0.3 : 1,
              transition: "all 0.2s",
            }}>
              {o.text}
            </button>
          ))}
        </div>

        {revealed && (
          <div style={{ ...glass(0.15), padding: "18px 20px", animation: "fadeIn 0.4s ease" }}>
            <span style={{ fontSize: 9, color: ch.color, fontFamily: "monospace", fontWeight: 800, letterSpacing: 1.5, display: "block", marginBottom: 8 }}>{ch.emoji} {ch.name.toUpperCase()} SAYS</span>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", lineHeight: 1.85, margin: 0 }}>{item.breakdown}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function TranslateView({ item, onBack }) {
  const ch = CHARACTERS.translate;
  const [activeLevel, setActiveLevel] = useState(null);
  const [showBad, setShowBad] = useState(false);

  return (
    <div style={{ minHeight: "100vh", fontFamily: "'Nunito', sans-serif", color: "#fff", position: "relative" }}>
      <BG accent={ch.color} />
      <div style={{ position: "relative", zIndex: 1, maxWidth: 560, margin: "0 auto", padding: "16px 16px 80px" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontSize: 13, padding: 0, marginBottom: 16 }}>← back</button>
        <CharacterBadge char={ch} size="large" />

        <div style={{ marginTop: 16, padding: "16px 20px", background: "rgba(67,233,123,0.08)", borderRadius: 16, border: "1px solid rgba(67,233,123,0.2)", marginBottom: 6 }}>
          <span style={{ fontSize: 9, color: "#43e97b", fontFamily: "monospace", fontWeight: 800, letterSpacing: 1.5 }}>WHAT YOU MEAN</span>
          <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>"{item.intent}"</div>
        </div>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 20 }}>{item.context}</p>

        <button onClick={() => setShowBad(!showBad)} style={{
          ...glass(showBad ? 0.15 : 0.08), width: "100%", padding: "12px 16px",
          cursor: "pointer", textAlign: "left", marginBottom: 16,
          borderColor: "rgba(255,69,58,0.3)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#FF453A" }}>🔴 Direct version</span>
            <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>{showBad ? "−" : "+"}</span>
          </div>
          {showBad && (
            <div style={{ marginTop: 10 }}>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", fontStyle: "italic", marginBottom: 6 }}>"{item.bad}"</div>
              <div style={{ fontSize: 12, color: "#FF453A", lineHeight: 1.6, opacity: 0.8 }}>{item.badWhy}</div>
            </div>
          )}
        </button>

        <span style={{ fontSize: 9, color: ch.color, fontFamily: "monospace", fontWeight: 800, letterSpacing: 1.5, display: "block", marginBottom: 10 }}>WAYS TO SAY IT WITHOUT SAYING IT</span>
        {item.levels.map((lv, i) => {
          const open = activeLevel === i;
          const dotColors = ["#FFD700", "#FF9F0A", "#FF453A"];
          return (
            <div key={i} style={{ ...glass(open ? 0.2 : 0.08), marginBottom: 6, overflow: "hidden", transition: "all 0.2s" }}>
              <button onClick={() => setActiveLevel(open ? null : i)} style={{
                width: "100%", padding: "12px 16px", background: "none", border: "none", cursor: "pointer", textAlign: "left",
                display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 4, background: dotColors[i], boxShadow: `0 0 8px ${dotColors[i]}44` }} />
                  <span style={{ fontSize: 14, fontWeight: 700 }}>{lv.label}</span>
                </div>
                <span style={{ color: "rgba(255,255,255,0.3)" }}>{open ? "−" : "+"}</span>
              </button>
              {open && (
                <div style={{ padding: "0 16px 16px", animation: "fadeIn 0.2s ease" }}>
                  <div style={{ ...glass(0.1), padding: "12px 16px", marginBottom: 10, fontSize: 14, lineHeight: 1.55, fontStyle: "italic", color: "rgba(255,255,255,0.85)" }}>
                    {lv.text}
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.75 }}>{lv.why}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProxyView({ item, onBack }) {
  const ch = CHARACTERS.proxy;
  const [showSubtext, setShowSubtext] = useState(false);

  return (
    <div style={{ minHeight: "100vh", fontFamily: "'Nunito', sans-serif", color: "#fff", position: "relative" }}>
      <BG accent={ch.color} />
      <div style={{ position: "relative", zIndex: 1, maxWidth: 560, margin: "0 auto", padding: "16px 16px 80px" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontSize: 13, padding: 0, marginBottom: 16 }}>← back</button>
        <CharacterBadge char={ch} size="large" />
        <h2 style={{ fontSize: 22, fontWeight: 800, marginTop: 16, marginBottom: 4 }}>{item.title}</h2>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 16 }}>{item.context}</p>

        <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
          <div style={{ ...glass(0.1), flex: 1, padding: "8px 12px", fontSize: 12 }}>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", fontFamily: "monospace", fontWeight: 800, letterSpacing: 1, marginBottom: 2 }}>SURFACE</div>
            <div style={{ color: "rgba(255,255,255,0.7)" }}>{item.surface_topic}</div>
          </div>
          <div style={{ ...glass(0.1), flex: 1, padding: "8px 12px", fontSize: 12, borderColor: `${ch.color}33` }}>
            <div style={{ fontSize: 9, color: ch.color, fontFamily: "monospace", fontWeight: 800, letterSpacing: 1, marginBottom: 2 }}>UNDERNEATH</div>
            <div style={{ color: ch.color, opacity: 0.8 }}>{item.real_topic}</div>
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          {item.conversation.map((c, i) => (
            <div key={i} style={{
              ...glass(0.08), padding: "10px 14px", marginBottom: 4,
              marginLeft: c.speaker === "B" ? 32 : 0, maxWidth: "88%",
              borderRadius: c.speaker === "A" ? "14px 14px 14px 4px" : "14px 14px 4px 14px",
              animation: `fadeIn 0.3s ease ${i * 0.04}s both`,
            }}>
              <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", fontFamily: "monospace", fontWeight: 800, letterSpacing: 1 }}>{c.speaker}</span>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.85)", lineHeight: 1.55, marginTop: 2 }}>{c.text}</div>
              {showSubtext && (
                <div style={{ marginTop: 6, padding: "6px 10px", background: `${ch.color}11`, borderRadius: 8, borderLeft: `2px solid ${ch.color}55`, fontSize: 12, color: ch.color, lineHeight: 1.55, fontStyle: "italic", opacity: 0.85 }}>
                  {c.subtext}
                </div>
              )}
            </div>
          ))}
        </div>

        <button onClick={() => setShowSubtext(!showSubtext)} style={{
          ...glass(showSubtext ? 0.2 : 0.1), padding: "10px 18px", width: "100%",
          cursor: "pointer", fontSize: 13, fontWeight: 700, color: showSubtext ? ch.color : "#fff",
          borderColor: showSubtext ? `${ch.color}44` : "rgba(255,255,255,0.1)", marginBottom: 16,
        }}>
          {showSubtext ? "hide subtext" : "🪞 reveal what they're really saying"}
        </button>

        {showSubtext && (
          <div style={{ ...glass(0.15), padding: "18px 20px", animation: "fadeIn 0.4s ease" }}>
            <span style={{ fontSize: 9, color: ch.color, fontFamily: "monospace", fontWeight: 800, letterSpacing: 1.5, display: "block", marginBottom: 8 }}>{ch.emoji} THE PROXY</span>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.85, margin: 0 }}>{item.breakdown}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function RewriteView({ item, onBack }) {
  const ch = CHARACTERS.rewrite;
  const [response, setResponse] = useState("");
  const [saved, setSaved] = useState(false);
  const [showHints, setShowHints] = useState(false);

  return (
    <div style={{ minHeight: "100vh", fontFamily: "'Nunito', sans-serif", color: "#fff", position: "relative" }}>
      <BG accent={ch.color} />
      <div style={{ position: "relative", zIndex: 1, maxWidth: 560, margin: "0 auto", padding: "16px 16px 80px" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontSize: 13, padding: 0, marginBottom: 16 }}>← back</button>
        <CharacterBadge char={ch} size="large" />

        <div style={{ ...glass(0.08), padding: "16px 20px", marginTop: 16, marginBottom: 6 }}>
          <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", fontFamily: "monospace", fontWeight: 800, letterSpacing: 1.5 }}>THE FLAT VERSION</span>
          <div style={{ fontSize: 17, color: "rgba(255,255,255,0.5)", fontStyle: "italic", marginTop: 4, lineHeight: 1.5 }}>"{item.flat}"</div>
        </div>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 16 }}>{item.context}</p>

        <div style={{ padding: "14px 18px", background: `${ch.color}11`, borderRadius: 16, border: `1px solid ${ch.color}22`, marginBottom: 20 }}>
          <div style={{ fontSize: 14, color: ch.color, lineHeight: 1.7, fontWeight: 600 }}>{item.challenge}</div>
        </div>

        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", fontFamily: "monospace", fontWeight: 800, letterSpacing: 1.5, display: "block", marginBottom: 8 }}>YOUR VERSION</span>
        <textarea value={response} onChange={e => { setResponse(e.target.value); setSaved(false); }}
          placeholder="Write your version here..."
          style={{
            width: "100%", minHeight: 100, padding: "14px 16px",
            ...glass(0.08), color: "#fff", fontSize: 14, lineHeight: 1.7,
            resize: "none", outline: "none", fontFamily: "'Nunito', sans-serif", boxSizing: "border-box",
            borderColor: saved ? "#43e97b" : "rgba(255,255,255,0.1)",
          }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{response.length > 0 ? `${response.length}` : ""}</span>
          <button onClick={() => setSaved(true)} disabled={response.length < 5} style={{
            ...glass(response.length >= 5 ? 0.2 : 0.05), padding: "8px 18px",
            cursor: response.length >= 5 ? "pointer" : "default",
            fontSize: 12, fontWeight: 700, color: response.length >= 5 ? "#43e97b" : "rgba(255,255,255,0.2)",
          }}>
            {saved ? "✓ saved" : "save draft"}
          </button>
        </div>

        {item.hints && (
          <div style={{ marginTop: 16 }}>
            <button onClick={() => setShowHints(!showHints)} style={{
              ...glass(0.08), padding: "8px 14px", cursor: "pointer",
              fontSize: 12, color: "rgba(255,255,255,0.4)", fontWeight: 600,
            }}>
              {showHints ? "hide hints" : "✨ stuck? tap for hints"}
            </button>
            {showHints && (
              <div style={{ ...glass(0.1), padding: "12px 16px", marginTop: 6, animation: "fadeIn 0.2s ease" }}>
                {item.hints.map((h, i) => (
                  <div key={i} style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.6, marginBottom: i < item.hints.length - 1 ? 6 : 0 }}>→ {h}</div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function DiagnoseView({ item, onBack }) {
  const ch = CHARACTERS.diagnose;
  const isCringe = item.type === "cringe";
  const [response, setResponse] = useState("");
  const [showInsight, setShowInsight] = useState(false);

  return (
    <div style={{ minHeight: "100vh", fontFamily: "'Nunito', sans-serif", color: "#fff", position: "relative" }}>
      <BG accent={isCringe ? "#FF453A" : ch.color} />
      <div style={{ position: "relative", zIndex: 1, maxWidth: 560, margin: "0 auto", padding: "16px 16px 80px" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontSize: 13, padding: 0, marginBottom: 16 }}>← back</button>
        <CharacterBadge char={ch} size="large" />

        <div style={{ display: "flex", gap: 6, marginTop: 12, marginBottom: 12 }}>
          <span style={{
            padding: "3px 10px", borderRadius: 20, fontSize: 9, fontFamily: "monospace", fontWeight: 800, letterSpacing: 1,
            background: isCringe ? "rgba(255,69,58,0.15)" : "rgba(255,255,255,0.06)",
            color: isCringe ? "#FF453A" : "rgba(255,255,255,0.5)",
            border: `1px solid ${isCringe ? "rgba(255,69,58,0.3)" : "rgba(255,255,255,0.1)"}`,
          }}>
            {isCringe ? "🧀 CRINGE CHECK" : "💀 DEAD CONVERSATION"}
          </span>
        </div>

        <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 12 }}>{item.title}</h2>

        <div style={{
          ...glass(0.1), padding: "14px 18px", marginBottom: 16,
          borderColor: isCringe ? "rgba(255,69,58,0.2)" : "rgba(255,255,255,0.08)",
          whiteSpace: "pre-wrap", fontSize: 14, color: isCringe ? "rgba(255,200,200,0.9)" : "rgba(255,255,255,0.75)",
          lineHeight: 1.7, fontStyle: isCringe ? "italic" : "normal",
        }}>
          {item.conversation}
        </div>

        <div style={{ padding: "14px 18px", background: "rgba(255,159,10,0.08)", borderRadius: 16, border: "1px solid rgba(255,159,10,0.2)", marginBottom: 20 }}>
          <div style={{ fontSize: 14, color: "#FF9F0A", lineHeight: 1.7 }}>{item.prompt}</div>
        </div>

        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", fontFamily: "monospace", fontWeight: 800, letterSpacing: 1.5, display: "block", marginBottom: 8 }}>YOUR DIAGNOSIS</span>
        <textarea value={response} onChange={e => { setResponse(e.target.value); setShowInsight(false); }}
          placeholder={isCringe ? "What makes this cringe? How would you fix it?" : "Where does it die? What would you change?"}
          style={{
            width: "100%", minHeight: 90, padding: "14px 16px",
            ...glass(0.08), color: "#fff", fontSize: 14, lineHeight: 1.7,
            resize: "none", outline: "none", fontFamily: "'Nunito', sans-serif", boxSizing: "border-box",
          }}
        />

        <button onClick={() => setShowInsight(true)} style={{
          ...glass(0.15), marginTop: 10, padding: "10px 18px", width: "100%",
          cursor: "pointer", fontSize: 13, fontWeight: 700, color: ch.color,
        }}>
          {showInsight ? "breakdown below ↓" : "🔬 see the breakdown"}
        </button>

        {showInsight && (
          <div style={{ ...glass(0.15), padding: "18px 20px", marginTop: 12, animation: "fadeIn 0.4s ease" }}>
            <span style={{ fontSize: 9, color: ch.color, fontFamily: "monospace", fontWeight: 800, letterSpacing: 1.5, display: "block", marginBottom: 8 }}>{ch.emoji} SCALPEL'S DIAGNOSIS</span>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.85, margin: 0 }}>{item.insight}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function SparMode({ scenario, onBack }) {
  const ch = CHARACTERS.spar;
  const [msgs, setMsgs] = useState([{ role: "them", text: scenario.opener }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, feedback]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const text = input.trim(); setInput("");
    const next = [...msgs, { role: "you", text }];
    setMsgs(next); setLoading(true); setFeedback(null);
    try {
      // BYOK: key stays in the browser, sent only to Anthropic.
      let key = "";
      try { key = (localStorage.getItem("tl_anthropic_key") || "").trim(); } catch {}
      if (!key && typeof window !== "undefined") {
        key = (window.prompt("Paste your Anthropic API key to spar. It stays in your browser and is sent only to Anthropic.") || "").trim();
        if (key) { try { localStorage.setItem("tl_anthropic_key", key); } catch {} }
      }
      if (!key) throw new Error("Add your Anthropic API key to use Spar.");
      const history = next.map(m => `${m.role === "them" ? "Them" : "You"}: ${m.text}`).join("\n");
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
        body: JSON.stringify({
          model: "claude-sonnet-5-5", thinking: { type: "between_tools" }, max_tokens: 900,
          system: `You play two roles in a social skills training app focused on SUBTEXT.

ROLE 1 — THE OTHER PERSON:
Scenario: "${scenario.setup}"
Respond in character. Be real, layered. Your responses have SUBTEXT. React to the user's subtext (or lack of it). If too direct, pull back. If they use implication well, respond to the unspoken thing. 1-3 sentences. Natural, specific.

ROLE 2 — SUBTEXT COACH:
Analyze for: SUBTEXT (anything between the lines?), INDIRECTNESS (proxy topics, implication?), TENSION (created/maintained or flattened?), READING (responded to subtext or literal words?), CRINGE CHECK (sounds rehearsed or like a "line"?).
Be blunt. Reference specific words/phrases.

Format EXACTLY:
REPLY: [1-3 sentences in character]
COACH: [2-4 sentences of feedback]`,
          messages: [{ role: "user", content: history }],
        }),
      });
      if (!res.ok) {
        // A key that was refused is forgotten, so the next try asks for a new one.
        if (res.status === 401 || res.status === 403) { try { localStorage.removeItem("tl_anthropic_key"); } catch {} }
        throw new Error(apiMessage(res.status, await res.text()));
      }
      const data = await res.json();
      const full = data.content?.find(b => b.type === "text")?.text || "";
      const reply = full.match(/REPLY:\s*([\s\S]*?)(?=COACH:|$)/)?.[1]?.trim();
      const coach = full.match(/COACH:\s*([\s\S]*)/)?.[1]?.trim() || "";
      if (!reply) throw new Error("The AI didn't give a usable answer. Try again.");
      setMsgs(p => [...p, { role: "them", text: reply }]);
      if (coach) setFeedback(coach);
    } catch (e) {
      // Put the line back in the box, so it can be sent again without retyping.
      setMsgs(msgs); setInput(text);
      setFeedback(e instanceof TypeError ? "Couldn't reach Anthropic. Check your connection and try again." : e.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", fontFamily: "'Nunito', sans-serif", color: "#fff", position: "relative" }}>
      <BG accent={ch.color} />
      <div style={{ position: "relative", zIndex: 1, padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontSize: 13, padding: 0, marginBottom: 4 }}>← back</button>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 18 }}>{ch.emoji}</span>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{scenario.title}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{scenario.setup}</div>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: 16, position: "relative", zIndex: 1 }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ maxWidth: "82%", marginBottom: 8, marginLeft: m.role === "you" ? "auto" : 0 }}>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.25)", fontFamily: "monospace", fontWeight: 800, letterSpacing: 1, marginBottom: 2, textAlign: m.role === "you" ? "right" : "left" }}>{m.role.toUpperCase()}</div>
            <div style={{
              ...glass(m.role === "you" ? 0.15 : 0.08),
              padding: "10px 14px", fontSize: 14, lineHeight: 1.55,
              borderRadius: m.role === "you" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
              background: m.role === "you"
                ? "linear-gradient(135deg, rgba(118,75,162,0.2), rgba(102,126,234,0.1))"
                : glass(0.08).background,
            }}>{m.text}</div>
          </div>
        ))}
        {loading && <div style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", padding: "4px 0" }}>...</div>}
        {feedback && (
          <div style={{
            ...glass(0.15), padding: "10px 14px",
            borderColor: "rgba(255,159,10,0.3)", borderLeft: `3px solid #FF9F0A`,
            marginTop: 4, marginBottom: 8, animation: "fadeIn 0.3s ease",
          }}>
            <div style={{ fontSize: 9, color: "#FF9F0A", fontFamily: "monospace", fontWeight: 800, letterSpacing: 1, marginBottom: 3 }}>⚡ LIVE WIRE SAYS</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.65 }}>{feedback}</div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div style={{ padding: "10px 16px", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: 8, position: "relative", zIndex: 1 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()}
          placeholder="What do you say..."
          style={{ flex: 1, padding: "10px 14px", borderRadius: 14, ...glass(0.1), fontSize: 14, outline: "none", color: "#fff", fontFamily: "'Nunito', sans-serif" }}
        />
        <button onClick={send} disabled={!input.trim() || loading} style={{
          ...glass(input.trim() ? 0.25 : 0.05), padding: "10px 18px", borderRadius: 14,
          fontSize: 13, fontWeight: 700, cursor: input.trim() ? "pointer" : "default",
          color: input.trim() ? "#43e97b" : "rgba(255,255,255,0.15)",
        }}>→</button>
      </div>
    </div>
  );
}

// ── MAIN APP ─────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState("home");
  const [activeItem, setActiveItem] = useState(null);
  const [tab, setTab] = useState("decode");

  const go = (v, item) => { setActiveItem(item); setView(v); };
  const home = () => setView("home");

  if (view === "decode" && activeItem) return <DecodeView item={activeItem} onBack={home} />;
  if (view === "translate" && activeItem) return <TranslateView item={activeItem} onBack={home} />;
  if (view === "proxy" && activeItem) return <ProxyView item={activeItem} onBack={home} />;
  if (view === "rewrite" && activeItem) return <RewriteView item={activeItem} onBack={home} />;
  if (view === "diagnose" && activeItem) return <DiagnoseView item={activeItem} onBack={home} />;
  if (view === "spar" && activeItem) return <SparMode scenario={activeItem} onBack={home} />;

  const tabs = [
    { k: "decode", ...CHARACTERS.decode },
    { k: "translate", ...CHARACTERS.translate },
    { k: "proxy", ...CHARACTERS.proxy },
    { k: "rewrite", ...CHARACTERS.rewrite },
    { k: "diagnose", ...CHARACTERS.diagnose },
    { k: "spar", ...CHARACTERS.spar },
  ];

  const tabDesc = {
    decode: "Read a conversation. Identify what's actually being communicated underneath.",
    translate: "Given what you MEAN, learn to communicate it without saying it directly.",
    proxy: "Two conversations at once — the one you hear, and the one underneath.",
    rewrite: "Take flat statements and transform them. No right answers — just flat and electric.",
    diagnose: "Why conversations die. Why 'smooth' lines are cringe. The self-audit skill.",
    spar: "Practice conversations where subtext matters. AI coaches you in real time.",
  };

  const ch = CHARACTERS[tab];

  const items = {
    decode: DECODES, translate: TRANSLATES, proxy: PROXIES,
    rewrite: REWRITES, diagnose: DIAGNOSES, spar: SPAR_SCENARIOS,
  };

  return (
    <div style={{ minHeight: "100vh", fontFamily: "'Nunito', sans-serif", color: "#fff", position: "relative" }}>
      <BG accent={ch.color} />
      <div style={{ position: "relative", zIndex: 1, maxWidth: 560, margin: "0 auto", padding: "16px 16px 80px" }}>

        <div style={{ paddingTop: 24, paddingBottom: 20, textAlign: "center" }}>
          <h1 style={{
            fontSize: 32, fontWeight: 900, letterSpacing: -1, marginBottom: 4,
            background: "linear-gradient(135deg, #fff, rgba(255,255,255,0.6))",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>Tension Lab</h1>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", margin: 0 }}>
            The real conversation is never the one you can hear.
          </p>
        </div>

        {/* Tab bar */}
        <div style={{ display: "flex", gap: 4, marginBottom: 20, overflowX: "auto", WebkitOverflowScrolling: "touch", paddingBottom: 4 }}>
          {tabs.map(t => (
            <button key={t.k} onClick={() => setTab(t.k)} style={{
              ...glass(tab === t.k ? 0.25 : 0.06),
              flex: "0 0 auto", padding: "8px 10px", cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
              borderColor: tab === t.k ? `${t.color}55` : "rgba(255,255,255,0.05)",
              minWidth: 54, transition: "all 0.2s",
            }}>
              <span style={{ fontSize: 18 }}>{t.emoji}</span>
              <span style={{ fontSize: 8, fontWeight: 800, letterSpacing: 0.5, color: tab === t.k ? t.color : "rgba(255,255,255,0.25)" }}>{t.name}</span>
            </button>
          ))}
        </div>

        {/* Character intro */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <CharacterBadge char={ch} size="large" />
        </div>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", marginBottom: 16, lineHeight: 1.6 }}>
          {tabDesc[tab]}
        </p>

        {/* Items */}
        {tab === "decode" && DECODES.map((d, i) => (
          <GlassCard key={d.id} onClick={() => go("decode", d)} style={{ animationDelay: `${i * 0.04}s` }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{d.title}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{d.context}</div>
          </GlassCard>
        ))}

        {tab === "translate" && TRANSLATES.map((t, i) => (
          <GlassCard key={t.id} onClick={() => go("translate", t)} style={{ animationDelay: `${i * 0.04}s` }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#FF9F0A" }}>"{t.intent}"</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{t.context}</div>
          </GlassCard>
        ))}

        {tab === "proxy" && PROXIES.map((p, i) => (
          <GlassCard key={p.id} onClick={() => go("proxy", p)} style={{ animationDelay: `${i * 0.04}s` }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{p.title}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>Surface: {p.surface_topic}</div>
            <div style={{ fontSize: 12, color: "#5ED4C8", marginTop: 1, opacity: 0.7 }}>Underneath: {p.real_topic}</div>
          </GlassCard>
        ))}

        {tab === "rewrite" && REWRITES.map((r, i) => (
          <GlassCard key={r.id} onClick={() => go("rewrite", r)} style={{ animationDelay: `${i * 0.04}s` }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.5)", fontStyle: "italic" }}>"{r.flat}"</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 2 }}>{r.context}</div>
          </GlassCard>
        ))}

        {tab === "diagnose" && DIAGNOSES.map((d, i) => (
          <GlassCard key={d.id} onClick={() => go("diagnose", d)} style={{
            animationDelay: `${i * 0.04}s`,
            borderColor: d.type === "cringe" ? "rgba(255,69,58,0.2)" : "rgba(255,255,255,0.06)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{d.title}</div>
              {d.type === "cringe" && (
                <span style={{ fontSize: 8, padding: "2px 8px", borderRadius: 10, background: "rgba(255,69,58,0.15)", color: "#FF453A", fontFamily: "monospace", fontWeight: 800, letterSpacing: 0.5 }}>CRINGE</span>
              )}
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 2 }}>{d.prompt.substring(0, 70)}...</div>
          </GlassCard>
        ))}

        {tab === "spar" && SPAR_SCENARIOS.map((sc, i) => (
          <GlassCard key={sc.id} onClick={() => go("spar", sc)} style={{ animationDelay: `${i * 0.04}s` }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{sc.title}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{sc.setup}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", marginTop: 6, fontStyle: "italic" }}>"{sc.opener}"</div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
