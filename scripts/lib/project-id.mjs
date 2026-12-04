// Makes a project's web address (ID) from its title, so nobody has to type IDs in Excel.
//
// Rules:
//   1. lowercase; accents removed (é -> e)
//   2. possessive "'s" dropped:      "Reddy’s"  -> "reddy"
//   3. dots joined into initials:    "A.V."     -> "av",  "Dr." -> "dr"
//   4. "&" and every other symbol become a word break: "Stonecraft-Woods" -> "stonecraft woods"
//   5. small linking words dropped:  a, an, the, of, for, and, at, in, on, by, to
//   6. remaining words joined with hyphens
//
//   "Dr. Reddy’s Residency"        -> "dr-reddy-residency"
//   "Mr. A.V. Reddy’s Residence"   -> "mr-av-reddy-residence"
//   "Twin Houses for Sriman"       -> "twin-houses-sriman"
//
// Two projects with the same title get "-2", "-3", ... in Excel row order (see makeUniqueIds).

const SMALL_WORDS = new Set(['a', 'an', 'the', 'of', 'for', 'and', 'at', 'in', 'on', 'by', 'to']);

export function makeProjectId(title) {
  const words = String(title || '')
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['’‘`]s\b/g, '')          // possessive 's
    .replace(/['’‘`]/g, '')              // other apostrophes
    .replace(/\b([a-z])\.(?=[a-z]\.)/g, '$1') // initials: a.v. -> av.
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(w => w && !SMALL_WORDS.has(w));
  return words.join('-');
}

// Gives every title an ID; repeats get -2, -3 ... so every address is unique.
export function makeUniqueIds(titles) {
  const used = new Map();
  return titles.map(title => {
    const base = makeProjectId(title);
    const n = (used.get(base) || 0) + 1;
    used.set(base, n);
    return n === 1 ? base : `${base}-${n}`;
  });
}
