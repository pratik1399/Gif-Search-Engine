const emotionLexicon = {
  happy: [
    "happy",
    "joy",
    "joyful",
    "excited",
    "awesome",
    "great",
    "amazing",
    "passed",
    "win",
    "winner",
    "celebrate",
    "celebration",
    "love",
    "good",
    "success",
    "proud"
  ],
  sad: [
    "sad",
    "cry",
    "crying",
    "upset",
    "hurt",
    "bad",
    "lonely",
    "miss",
    "lost",
    "fail",
    "failed",
    "heartbroken"
  ],
  angry: [
    "angry",
    "mad",
    "annoyed",
    "irritated",
    "furious",
    "hate",
    "rage",
    "frustrated"
  ],
  surprised: [
    "surprised",
    "shocked",
    "wow",
    "unexpected",
    "unbelievable",
    "omg",
    "amazed"
  ],
  tired: [
    "tired",
    "sleepy",
    "exhausted",
    "drained",
    "bored",
    "lazy",
    "monday"
  ],
  stressed: [
    "stress",
    "stressed",
    "anxious",
    "nervous",
    "pressure",
    "deadline",
    "exam",
    "workload"
  ]
};

const intentLexicon = {
  reaction: ["when", "that moment", "mood", "me when", "reaction"],
  celebration: ["congratulations", "congrats", "party", "celebrate", "passed", "won"],
  support: ["sorry", "comfort", "support", "hope", "get well", "miss you"],
  work: ["office", "job", "meeting", "deadline", "project", "boss", "work"],
  study: ["exam", "study", "assignment", "college", "school", "marks"]
};

const stopWords = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "but",
  "for",
  "from",
  "i",
  "im",
  "in",
  "is",
  "it",
  "me",
  "my",
  "of",
  "on",
  "or",
  "so",
  "the",
  "this",
  "to",
  "very",
  "was",
  "we",
  "with",
  "you"
]);

const negationWords = new Set(["not", "never", "no", "dont", "can't", "cannot"]);

const tokenize = text =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, " ")
    .split(/\s+/)
    .filter(Boolean);

const findBestMatch = (tokens, lexicon) => {
  return Object.keys(lexicon).reduce(
    (best, label) => {
      const score = lexicon[label].reduce((count, word) => {
        return count + (tokens.includes(word) ? 1 : 0);
      }, 0);

      return score > best.score ? { label, score } : best;
    },
    { label: "neutral", score: 0 }
  );
};

const findIntent = text => {
  const normalizedText = text.toLowerCase();

  return Object.keys(intentLexicon).find(intent =>
    intentLexicon[intent].some(phrase => normalizedText.includes(phrase))
  );
};

const extractKeywords = tokens => {
  return tokens
    .filter(token => token.length > 2 && !stopWords.has(token) && !negationWords.has(token))
    .slice(0, 4);
};

export const analyzeText = text => {
  const tokens = tokenize(text);
  const emotionMatch = findBestMatch(tokens, emotionLexicon);
  const intent = findIntent(text) || "general";
  const keywords = extractKeywords(tokens);
  const hasNegation = tokens.some(token => negationWords.has(token));
  const emotion = hasNegation && emotionMatch.label === "happy" ? "sad" : emotionMatch.label;

  const searchParts = [
    emotion !== "neutral" ? emotion : null,
    intent !== "general" ? intent : null,
    ...keywords
  ].filter(Boolean);

  return {
    emotion,
    intent,
    keywords,
    confidence: Math.min(95, 45 + emotionMatch.score * 20 + keywords.length * 5),
    searchQuery: searchParts.length > 0 ? searchParts.join(" ") : text
  };
};
