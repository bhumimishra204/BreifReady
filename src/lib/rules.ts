
import type { RequirementRule } from "@/types/requirement";

export const requirementRules: RequirementRule[] = [
  {
    id: "deliverable",
    title: "Deliverable",
    clearPatterns: [
      /\bportfolio website\b/i,
      /\be-commerce website\b/i,
      /\bbusiness website\b/i,
      /\blanding page\b/i,
      /\bweb application\b/i,
      /\bmobile app\b/i,
      /\bwebsite\b/i,
    ],
    unclearPatterns: [],
    question: "What type of product do you want to build?",
  },

  {
    id: "design",
    title: "Visual Style",
    clearPatterns: [
      /\b(?:minimal\s+)?black[- ]and[- ]white design\b/i,
      /\b(?:dark|light) theme\b/i,
      /\bmonochrome design\b/i,
    ],
    unclearPatterns: [
      /\bmodern\b/i,
      /\bprofessional\b/i,
      /\battractive\b/i,
      /\bbeautiful\b/i,
      /\bclean\b/i,
      /\bminimal\b/i,
    ],
    question:
      "Can you share design references or preferred colours?",
  },

  {
    id: "timeline",
    title: "Timeline",
    clearPatterns: [
      /\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},?\s+\d{4}\b/i,
      /\b\d{1,2}[/-]\d{1,2}[/-]\d{4}\b/,
      /\bwithin \d+ (days?|weeks?|months?)\b/i,
      /\bin \d+ (days?|weeks?|months?)\b/i,
    ],
    unclearPatterns: [
      /\bquickly\b/i,
      /\basap\b/i,
      /\burgent\b/i,
      /\bsoon\b/i,
      /\bjaldi\b/i,
    ],
    question: "What is the exact delivery deadline?",
  },

  {
    id: "pages",
    title: "Pages and Features",
    clearPatterns: [],
    unclearPatterns: [
      /\binclude\s+[^.!?]+/i,
      /\b\d+\s+pages?\b/i,
      /\bhomepage\b/i,
      /\babout page\b/i,
      /\bphoto gallery\b/i,
      /\bcontact form\b/i,
      /\bbooking page\b/i,
      /\bpayment gateway\b/i,
      /\buser login\b/i,
      /\bmultiple pages\b/i,
      /\bbasic features\b/i,
    ],
    question:
      "Can you confirm the complete page list and required functionality for each page?",
  },

  {
    id: "content",
    title: "Content Ownership",
    clearPatterns: [
      /\b(?:the client|client|I|you|we)\s+will\s+(?:provide|supply|send)\s+[^.!?]+/i,
    ],
    unclearPatterns: [
      /\bcontent\b/i,
      /\bimages\b/i,
      /\bphotos\b/i,
      /\bphotographs\b/i,
      /\btext\b/i,
    ],
    question:
      "Who will provide the text, images and other content?",
  },

  {
    id: "budget",
    title: "Budget",
    clearPatterns: [
      /(?:Rs\.?|INR|₹|\$)\s*\d[\d,]*(?:\.\d{1,2})?/i,
      /\b\d[\d,]*\s*(?:rupees|dollars)\b/i,
    ],
    unclearPatterns: [
      /\blow budget\b/i,
      /\baffordable\b/i,
      /\bcheap\b/i,
      /\bflexible budget\b/i,
    ],
    question: "What is the allocated project budget?",
  },

  {
    id: "acceptance",
    title: "Definition of Done",
    clearPatterns: [],
    unclearPatterns: [
      /\bfully functional\b/i,
      /\bbug[- ]free\b/i,
      /\bperfect\b/i,
      /\bcomplete website\b/i,
    ],
    question:
      "What conditions must be met for you to approve the project?",
  },
];
