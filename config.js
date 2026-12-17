// ============================================================
//  EDIT THIS FILE ONLY. Everything else reads from here.
// ============================================================
window.CFG = {
  // Unique room code for tonight. Letters, numbers and dashes only.
  room: "genai-omar-1217",

  // Seconds people get to read and vote in each round.
  voteSeconds: 45,

  // Call to action (leave applyUrl "" to hide the Apply button on phones)
  applyUrl: "",
  startDate: "To be decided",
  schedule: "Online · twice a week",
  price: "[Price]",
  presenter: "Omar Ali",
  partner: "Career 180",

  // Optional: full public link to index.html. Leave "" to build it
  // automatically from wherever these files are hosted.
  gameUrl: ""
};

window.ROUNDS = [
  {
    title: "Customer complaint reply",
    scenario: "An electronics store. Headphones arrived 3 days late, the box was damaged, and nobody answered the customer's calls.",
    lazyPrompt: "Reply to this customer complaint.",
    lazy: "Dear Customer, thank you for contacting us. We apologize for any inconvenience caused. Your satisfaction is important to us. We will look into this matter and get back to you as soon as possible. Best regards, Customer Service Team.",
    proPrompt: "You're a senior customer care lead at an electronics store. Reply to this customer whose headphones arrived 3 days late in a damaged box after unanswered calls. Be warm and human, take ownership without excuses, offer a free replacement if anything's wrong and a 15% voucher, give a direct contact name, and keep it under 80 words.",
    pro: "Hi Sara, you're right to be frustrated. Late delivery, a damaged box, and no answer on the phone isn't the experience you deserve. That's on us. If anything's wrong with the headphones, we'll swap them free, no questions. Here's a 15% voucher for your next order as a thank-you for your patience. I'm Mona, and you can reach me directly on 0100 123 4567."
  },
  {
    title: "Marketing post",
    scenario: "A small Cairo coffee shop launching a new iced Spanish latte for summer.",
    lazyPrompt: "Write an Instagram post for our new drink.",
    lazy: "Introducing our new iced Spanish latte! ☕ Made with the finest ingredients for a delicious taste. Come try it today at our shop! #coffee #newdrink #latte",
    proPrompt: "You're a social media copywriter for a cosy Cairo coffee shop whose audience is young professionals. Write an Instagram caption launching our iced Spanish latte. Open with a relatable summer-in-Cairo hook, make the drink feel like an escape, add a limited-time 'first week' offer, and end with a clear call to action. Max 50 words, 2 emojis, 3 hashtags.",
    pro: "Cairo at 3 pm: 40°C and a laptop that won't stop. 🥵 Your escape? Our new Iced Spanish Latte, creamy, cold and just sweet enough. First week only: buy one, get the second half price. Tag your coffee buddy and come cool down. 🧊 #CairoCoffee #IcedLatte #SummerEscape"
  },
  {
    title: "Meeting summary",
    scenario: "A messy 45-minute team meeting about a delayed product launch.",
    lazyPrompt: "Summarize this meeting.",
    lazy: "The team had a meeting about the product launch. They discussed several issues including delays, marketing, and budget. Various opinions were shared, and the team agreed to continue working on the launch and follow up later.",
    proPrompt: "You're an executive assistant. Summarize this meeting transcript for a busy manager who has 30 seconds. Use: one-line status, key decisions, action items with owner and deadline, and one open risk. No filler.",
    pro: "Status: Launch moved from 1 Feb to 15 Feb.\nDecisions: Cut the referral feature from v1; keep the ad budget unchanged.\nActions: Karim, supplier contract by Sunday. Nour, campaign dates by Tuesday. Hady, brief sales by Thursday.\nRisk: Supplier hasn't confirmed stock. No reply by Sunday and the date slips again."
  }
];

window.gameLink = function () {
  if (CFG.gameUrl) return CFG.gameUrl + (CFG.gameUrl.includes("?") ? "&" : "?") + "r=" + encodeURIComponent(CFG.room);
  return new URL("index.html?r=" + encodeURIComponent(CFG.room), location.href).href;
};
