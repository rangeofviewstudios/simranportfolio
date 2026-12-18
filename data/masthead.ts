// Nameplate options for the masthead. These are the only new words on the site: pick one and set `nameplate`.
// Preview all three side by side at /nameplates (local only, remove once chosen).

export type NameplateId = 'A' | 'B' | 'C';

export const nameplates: Record<NameplateId, { text: string; face: 'roman' | 'blackletter' | 'caps'; note: string }> = {
  A: { text: 'Simran Ahuja', face: 'roman', note: 'Your name, in the heading serif' },
  B: { text: 'The Ahuja Gazette', face: 'blackletter', note: 'Blackletter, like a 1920s city paper' },
  C: { text: 'The Ahuja Chronicle', face: 'caps', note: 'Spaced capitals, like a 1940s broadsheet' },
};

// The one in use across the site.
export const nameplate: NameplateId = 'A';
