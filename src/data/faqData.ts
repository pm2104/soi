
export type FAQ = {
  question: string;
  keywords: string[];
  answer: string;
};

export const faqData: FAQ[] = [
  {
    question: "What is SOI Global?",
    keywords: ["soi", "about", "company", "who are you", "what do you do"],
    answer:
      "SOI Global connects clients with professionals and helps them find the right expertise for their project requirements. Explore our website to learn more about our services."
  },
  {
    question: "How can I hire a professional?",
    keywords: ["hire", "hiring", "find professional", "engineer", "architect", "contractor", "supervisor"],
    answer:
      "You can explore the professionals listed on SOI Global, review their profiles and details, and select the professional who best matches your requirements. Visit our Hire Professional section to get started."
  },
  {
    question: "How can I register as a professional?",
    keywords: ["register", "registration", "join", "signup", "sign up", "professional account"],
    answer:
      "We welcome professionals to join the SOI Global network. Visit the Join as a Professional section on our website and complete the registration form with your professional details."
  },
  {
    question: "Which professionals are available?",
    keywords: ["available", "professionals", "engineers", "architects", "workers", "experts", "categories"],
    answer:
      "SOI Global is designed to connect clients with professionals across different fields. Visit our professionals section to explore available profiles and their expertise."
  },
  {
    question: "What services does SOI Global provide?",
    keywords: ["services", "service", "solutions", "offer", "work"],
    answer:
      "SOI Global helps clients connect with suitable professionals for their project requirements. Explore our website to learn about the services and professional categories available."
  },
  {
    question: "How do I contact SOI Global?",
    keywords: ["contact", "email", "phone", "call", "support", "reach", "help"],
    answer:
      "We're happy to help! You can reach our team by emailing info@soiglobal.in or by visiting the Contact Us page on our website."
  },
  {
    question: "Can I view a professional's profile?",
    keywords: ["profile", "details", "experience", "qualification", "portfolio", "bio"],
    answer:
      "Yes! You can explore professional profiles on SOI Global to learn more about their experience, qualifications and expertise."
  },
  {
    question: "How do I update my professional details?",
    keywords: ["update", "edit", "change", "modify", "professional details"],
    answer:
      "For assistance with updating your professional information, please contact our team at info@soiglobal.in."
  },
  {
    question: "Is SOI Global available for clients and professionals?",
    keywords: ["client", "clients", "professional", "both", "who can use"],
    answer:
      "Yes! SOI Global is designed to serve both clients looking for professionals and professionals interested in joining our network."
  },
  {
    question: "How can I get help?",
    keywords: ["help", "assistance", "problem", "issue", "query", "question"],
    answer:
      "I'm here to help with general questions about SOI Global. If you need further assistance, email our team at info@soiglobal.in."
  }
];

export const suggestedQuestions = [
  "What is SOI Global?",
  "How can I hire a professional?",
  "How can I register as a professional?",
  "How do I contact SOI Global?"
];

export function findFAQ(message: string): FAQ | null {
  const query = message.toLowerCase().trim();

  if (!query) return null;

  let bestMatch: FAQ | null = null;
  let highestScore = 0;

  for (const faq of faqData) {
    let score = 0;

    for (const keyword of faq.keywords) {
      const normalizedKeyword = keyword.toLowerCase();

      if (query === normalizedKeyword) {
        score += 5;
      } else if (query.includes(normalizedKeyword)) {
        score += 3;
      } else if (normalizedKeyword.includes(query) && query.length > 3) {
        score += 1;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = faq;
    }
  }

  return highestScore >= 2 ? bestMatch : null;
}
