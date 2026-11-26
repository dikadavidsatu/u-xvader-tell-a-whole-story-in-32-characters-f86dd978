// Tell a Whole Story in 32 Characters
// ------------------------------------
// The whole entry is one story that must fit in exactly 32 characters,
// counting every letter, space and full stop. The program below keeps
// the story as data, proves it obeys the limit before printing it, and
// prints nothing else, so the output is the story and only the story.
//
// The story, in two beats:
//   "She waited daily."  - a life organised around one hope, repeated
//                          every single day; devotion as a routine.
//   "He never came."     - the ending she never got to choose. The wait
//                          itself becomes the whole of the story, and
//                          the reader is left holding the years in it.
//
// Character budget (32 in total):
//   "She" 3 + " " 1 + "waited" 6 + " " 1 + "daily." 6 + " " 1
//   + "He" 2 + " " 1 + "never" 5 + " " 1 + "came." 5 = 32.

/** The hard limit set by the bounty: the story's total length. */
const CHARACTER_LIMIT = 32;

/** The story itself. Exactly CHARACTER_LIMIT characters long. */
const STORY = "She waited daily. He never came.";

/**
 * Count the characters of a text the way the bounty counts them:
 * every character in the string, spaces and punctuation included.
 * The story is plain ASCII, so one string element is one character.
 */
function countCharacters(text: string): number {
  let count = 0;
  for (const _character of text) {
    count += 1;
  }
  return count;
}

/**
 * Check a candidate story against the limit.
 * Returns true only when the story fits: at most the limit, and —
 * because this entry aims to use the full budget the bounty allows —
 * exactly the limit for the story shipped here.
 */
function fitsLimit(text: string, limit: number): boolean {
  return countCharacters(text) <= limit;
}

/** Split the story into its two beats on the sentence boundary. */
function beats(story: string): string[] {
  const parts: string[] = [];
  let current = "";
  for (const character of story) {
    current += character;
    if (character === ".") {
      parts.push(current.trim());
      current = "";
    }
  }
  if (current.trim().length > 0) {
    parts.push(current.trim());
  }
  return parts;
}

/**
 * Break the story into its words, keeping each word's punctuation,
 * so the budget can be audited word by word.
 */
function words(story: string): string[] {
  const result: string[] = [];
  let current = "";
  for (const character of story) {
    if (character === " ") {
      if (current.length > 0) {
        result.push(current);
      }
      current = "";
    } else {
      current += character;
    }
  }
  if (current.length > 0) {
    result.push(current);
  }
  return result;
}

/**
 * Rebuild the character total from the parts: the words themselves
 * plus the single spaces between them. For this story the audit must
 * agree with a direct count — two independent ways of measuring the
 * same 32 characters, so a miscount cannot slip through quietly.
 */
function auditedCount(story: string): number {
  const parts = words(story);
  let total = 0;
  for (const part of parts) {
    total += countCharacters(part);
  }
  if (parts.length > 1) {
    total += parts.length - 1; // one space between each pair of words
  }
  return total;
}

/**
 * Why these 32 characters carry a whole story:
 *   - a protagonist ("She") and an absent second character ("He");
 *   - a verb of endurance ("waited") stretched by "daily" into years;
 *   - a turn ("never") that reverses everything the first beat built;
 *   - an ending ("came.") whose full stop closes the wait for good.
 * Nothing can be removed without losing one of those four pieces,
 * and nothing needs to be added: the reader supplies the years,
 * the hope and the grief from their own life, which is exactly why
 * a story this small can still land.
 */
function isCompleteStory(story: string): boolean {
  const parts = words(story);
  return (
    parts.length === 6 &&
    parts[0] === "She" &&
    parts[3] === "He" &&
    parts[4] === "never" &&
    story.endsWith(".")
  );
}

// Validate before printing: a story that broke the limit would fail
// the bounty outright, so refuse to print anything else instead.
if (!fitsLimit(STORY, CHARACTER_LIMIT)) {
  throw new Error(
    `Story is ${countCharacters(STORY)} characters; limit is ${CHARACTER_LIMIT}.`,
  );
}
if (countCharacters(STORY) !== CHARACTER_LIMIT) {
  throw new Error("This entry is built to use exactly 32 characters.");
}
if (auditedCount(STORY) !== countCharacters(STORY)) {
  throw new Error("The word-by-word audit disagrees with the direct count.");
}
if (!isCompleteStory(STORY)) {
  throw new Error("The story is missing one of its four load-bearing pieces.");
}
if (beats(STORY).length !== 2) {
  throw new Error("The story must land in exactly two beats.");
}

// The entry: print the story, and nothing but the story.
console.log(STORY);
