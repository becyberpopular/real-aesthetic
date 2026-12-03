/**
 * Presentation copy for the native chat UI. These are site-owned strings:
 * heading, persona/teaser, quick replies, and thank-you wording. The widget
 * record's welcome/feedback/form lines are rendered verbatim from core state.
 */
export const chatCopy = {
  heading: "We're here to help",
  subHeading: "Ask about treatments, pricing, or booking a visit.",
  teaser: "Hi there! Chat with the Real Aesthetic team.",
  launcherLabel: "Chat with us",
  quickReplies: [
    { label: "Book a consultation", value: "I'd like to book a consultation." },
    { label: "Pricing", value: "Can you tell me about pricing?" },
    { label: "Treatments", value: "What treatments do you offer?" },
  ],
  inputPlaceholder: "Type a message…",
  sendLabel: "Send",
  attachLabel: "Attach a file",
  retryLabel: "Retry",
  loadingLabel: "Connecting…",
  historyLabel: "Load earlier messages",
  formTitle: "Let's get in touch",
  formSubmitLabel: "Start chat",
  formBackLabel: "Back",
  thankYouTitle: "Thanks for reaching out!",
  thankYouBody:
    "We've received your details. A member of the Real Aesthetic team will follow up shortly.",
  restartLabel: "Start a new chat",
  feedbackTitle: "How did we do today?",
  feedbackPositiveLabel: "Good",
  feedbackNegativeLabel: "Could be better",
  youLabel: "You",
  agentLabel: "Real Aesthetic",
  closeLabel: "Close chat",
} as const;
