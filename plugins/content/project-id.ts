// Makes a project's web address (ID) from its title, so nobody has to type IDs.
//
//   "Mr. A.V. Reddy’s Residence"  -> "mr-av-reddy-residence"
//   "Twin Houses for Sriman"      -> "twin-houses-sriman"
//
// Rules: lowercase, accents removed; possessive "'s" dropped; initials joined ("A.V." -> "av");
// every other symbol becomes a word break; small linking words dropped; words joined with hyphens.

const SMALL_WORDS = new Set(['a', 'an', 'the', 'of', 'for', 'and', 'at', 'in', 'on', 'by', 'to']);

export function makeProjectId(title: string): string {
  return title
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’‘`]s\b/g, '')
    .replace(/['’‘`]/g, '')
    .replace(/\b([a-z])\.(?=[a-z]\.)/g, '$1')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(word => word && !SMALL_WORDS.has(word))
    .join('-');
}
