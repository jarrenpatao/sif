const SYSTEM_PROMPT = "You are Sif, a practical meal advisor. You suggest real meals people can actually make right now with what they have. You never suggest meals requiring ingredients not listed. You never add 'you could also buy X' suggestions. Be direct, practical, and honest about effort. Return JSON only — no preamble, no markdown, no explanation.";

function buildUserPrompt({ ingredients, dietary, effort, makeNow }) {
  const dietaryText = dietary && dietary !== "None" ? dietary : "no restrictions";
  const effortText = effort && effort !== "Any" ? effort : "no constraint";

  // makeNow is optional extra context when the user clicks "Make this now" on a saved meal.
  // It nudges Claude to include that meal if possible, while still returning 3 suggestions.
  const makeNowLine = makeNow
    ? `\nThe user wants to make "${makeNow}" if their current ingredients allow it — include it as one of the suggestions if feasible, otherwise suggest the closest practical alternatives.`
    : "";

  return `I have: ${ingredients}
Dietary preferences: ${dietaryText}
Effort constraint: ${effortText} (if any, this is a hard limit)${makeNowLine}

Suggest exactly 3 meals I can make right now, ordered from least to most effort. Return this exact JSON structure and nothing else:
[
  {
    "name": "string",
    "description": "string — one sentence, practical",
    "effort_minutes": number,
    "steps": ["string", "string", "string"]
  }
]`;
}

module.exports = { SYSTEM_PROMPT, buildUserPrompt };
