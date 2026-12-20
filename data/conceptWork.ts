// Concept work: spec campaigns. Copy for the homepage card and the case study page.
// A `{ myCopy }` entry shows as a visible placeholder block until you replace it with a plain string.

// Change to true when the copy and slides are in. While false, the homepage card, the Concept Work
// link in the masthead and the case study page are all hidden.
export const conceptWorkLive: boolean = false;

export type Copy = string | { myCopy: string };

// Slides live in /public/concept-work/made-together/ as slide-01.png, slide-02.png, ...
// Until a file exists, a grey box with its file name shows in its place.
export const slideDir = '/concept-work/made-together';

export type Slide = { file: string; alt: string };

// alt text names each slide's place in the deck. Edit it to describe what is on the slide once the images are in.
export const slides: Slide[] = [
  { file: 'slide-01.png', alt: 'Made Together deck, slide 1: cover' },
  { file: 'slide-02.png', alt: 'Made Together deck, slide 2: Instagram rollout' },
  { file: 'slide-03.png', alt: 'Made Together deck, slide 3: TikTok rollout' },
  { file: 'slide-04.png', alt: 'Made Together deck, slide 4: X rollout' },
  { file: 'slide-05.png', alt: 'Made Together deck, slide 5: measuring it' },
];

export const madeTogether = {
  slug: 'made-together',
  href: '/concept-work/made-together',
  title: 'Made Together',
  label: 'Spec campaign for Klassy',
  tags: ['Brand Strategy', 'Social Media', 'PR'],
  summary: { myCopy: 'one-line summary' } as Copy,

  subtitle: 'A spec campaign for Klassy',
  disclaimer: { myCopy: 'spec disclaimer, it says this is unsolicited and I’m not affiliated with Klassy' } as Copy,

  brand: { myCopy: 'one-sentence brand description' } as Copy,

  found: {
    intro: { myCopy: 'what I noticed about Klassy’s audience and channels' } as Copy,
    statsLabel: 'Estimates from third-party tools',
    stats: [
      { value: '91%', label: 'Female audience among creators who mention Klassy' },
      { value: '25 to 44', label: 'Core age range (72% of that audience)' },
      { value: '207K', label: 'Estimated monthly site visits, about 94% from the US' },
      { value: '2020', label: 'The year Klassy last posted on X (@Klassynetwork, 108 followers)' },
    ],
    sources: 'Sources: Beacons, BrandSearch, Klassy’s X account. Checked December 2026.',
  },

  compare: [
    { name: 'Aerie', body: { myCopy: 'what they do well and what Klassy can learn' } as Copy },
    { name: 'OGL Move', body: { myCopy: 'what they do well and what Klassy can learn' } as Copy },
  ],

  idea: {
    heading: 'An open call for small women-run businesses',
    body: {
      myCopy: 'how the open call and the co-designed seasonal capsule work, and why the launch leads with press',
    } as Copy,
  },

  rollout: [
    { channel: 'Instagram', slide: 'slide-02.png', body: { myCopy: '1 to 2 lines' } as Copy },
    { channel: 'TikTok', slide: 'slide-03.png', body: { myCopy: '1 to 2 lines' } as Copy },
    { channel: 'X, reaching a new audience', slide: 'slide-04.png', body: { myCopy: '1 to 2 lines' } as Copy },
  ],

  measuring: { slide: 'slide-05.png', body: { myCopy: 'what I’d track and why' } as Copy },
};
