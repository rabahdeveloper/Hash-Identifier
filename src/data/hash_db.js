// Base de données des algorithmes de hash
export const HASH_DB = [
  { name: "MD5", length: 32, regex: /^[a-f0-9]{32}$/i, category: "md" },
  { name: "SHA-1", length: 40, regex: /^[a-f0-9]{40}$/i, category: "sha1" },
  { name: "SHA-224", length: 56, regex: /^[a-f0-9]{56}$/i, category: "sha2" },
  { name: "SHA-256", length: 64, regex: /^[a-f0-9]{64}$/i, category: "sha2" },
  { name: "SHA-384", length: 96, regex: /^[a-f0-9]{96}$/i, category: "sha2" },
  { name: "SHA-512", length: 128, regex: /^[a-f0-9]{128}$/i, category: "sha2" },
  { name: "SHA3-224", length: 56, regex: /^[a-f0-9]{56}$/i, category: "sha3" },
  { name: "SHA3-256", length: 64, regex: /^[a-f0-9]{64}$/i, category: "sha3" },
  { name: "SHA3-384", length: 96, regex: /^[a-f0-9]{96}$/i, category: "sha3" },
  {
    name: "SHA3-512",
    length: 128,
    regex: /^[a-f0-9]{128}$/i,
    category: "sha3",
  },
  {
    name: "RIPEMD-160",
    length: 40,
    regex: /^[a-f0-9]{40}$/i,
    category: "ripemd",
  },
  {
    name: "Whirlpool",
    length: 128,
    regex: /^[a-f0-9]{128}$/i,
    category: "whirlpool",
  },
  { name: "NTLM", length: 32, regex: /^[a-f0-9]{32}$/i, category: "ntlm" },
  { name: "CRC32", length: 8, regex: /^[a-f0-9]{8}$/i, category: "crc" },
  { name: "MySQL5", length: 40, regex: /^\*[a-f0-9]{40}$/i, category: "mysql" },
];

export function identifyHash(input) {
  const value = input.trim();
  if (!value) return { matches: [], error: null };

  // Détection MySQL (préfixé par *)
  if (value.startsWith("*")) {
    const matches = HASH_DB.filter((h) => h.regex.test(value));
    return { matches, error: null };
  }

  const matches = HASH_DB.filter((h) => h.regex.test(value));
  return { matches, error: null };
}
