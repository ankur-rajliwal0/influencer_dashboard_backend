const defaultKeywords = [
  "government",
  "scheme",
  "yojana",
  "digital india",
  "viksit bharat",
  "pm",
  "development",
  "startup india",
  "skill india",
];

export const classifyInfluencer = (influencer, criteria = {}) => {
  let score = 0;
  let matchedKeywords = [];
  let language = "Unknown";

  const bio = (influencer.Bio || "").toLowerCase();

  // -----------------------
  // Language Detection
  // -----------------------

  const englishPattern = /^[\x00-\x7F\s]+$/;

  if (englishPattern.test(bio)) {
    language = "English";
  } else {
    language = "Hindi";
  }

  // Language Score
  if (
    !criteria.language ||
    criteria.language === "Both" ||
    criteria.language === language
  ) {
    score += 20;
  }

  // -----------------------
  // Keywords
  // -----------------------

  let keywords = defaultKeywords;

  if (criteria.keywords && criteria.keywords.trim() !== "") {
    keywords = criteria.keywords
      .toLowerCase()
      .split(",")
      .map((item) => item.trim());
  }

  let keywordScore = 0;

  keywords.forEach((keyword) => {
    if (bio.includes(keyword)) {
      matchedKeywords.push(keyword);
      keywordScore += 10;
    }
  });

  keywordScore = Math.min(keywordScore, 40);

  score += keywordScore;

  // -----------------------
  // Followers
  // -----------------------

  if (Number(influencer.Followers) >= 100000) {
    score += 20;
  }

  // -----------------------
  // Platform
  // -----------------------

  const platform = (influencer.Platform || "").toLowerCase();

  if (
    platform === "instagram" ||
    platform === "x" ||
    platform === "youtube"
  ) {
    score += 20;
  }

  // -----------------------
  // Status
  // -----------------------

  const status =
    matchedKeywords.length > 0 && score >= 60
      ? "Matched"
      : "Rejected";

  // -----------------------
  // Relevance
  // -----------------------

  let relevance = "Not Relevant";

  if (matchedKeywords.length > 0) {
    if (score >= 80) {
      relevance = "High";
    } else if (score >= 60) {
      relevance = "Medium";
    } else {
      relevance = "Low";
    }
  }

  // -----------------------
  // Reason
  // -----------------------

  const reason =
    matchedKeywords.length > 0
      ? `Matched because bio contains: ${matchedKeywords.join(", ")}.`
      : "No matching keywords found.";

  return {
    ...influencer,
    language,
    score,
    relevance,
    matchedKeywords,
    status,
    reason,
  };
};