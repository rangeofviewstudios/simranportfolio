// Concept work: spec campaigns. Copy for the homepage card and the case study page.
// A `{ myCopy }` entry shows as a visible placeholder block until you replace it with a plain string.

// Change to true when the copy and slides are in. While false, the homepage card, the Concept Work
// link in the masthead and the case study page are all hidden.
export const conceptWorkLive: boolean = true;

export type Copy = string | { myCopy: string };

// Still images of deck slides, used only by the homepage card (a link can't hold live embeds).
// Made by screenshotting the deck at 1600x900. Retake them if those slides change.
export const slideDir = '/concept-work/made-together';

export type Slide = { file: string; alt: string };

// The first four sit in the homepage card's stack, slide-01 on top.
export const slides: Slide[] = [
  { file: 'slide-01.png', alt: 'Made Together deck, cover: a seasonal open call for small women-run businesses' },
  { file: 'slide-15.png', alt: 'Made Together deck, Instagram slide with a phone mockup of the open-call post' },
  { file: 'slide-16.png', alt: 'Made Together deck, TikTok slide with klassy’s TikTok revenue chart' },
  { file: 'slide-18.png', alt: 'Made Together deck, X slide with klassy’s X profile' },
];

// The live deck, served from made-together-deck/ by scripts/copy-deck.mjs.
// The case study page embeds single slides from it by number, so the Instagram, TikTok and YouTube embeds play.
export const deckHref = '/made-together';

export type DeckRef = { n: number; title: string };

export const madeTogether = {
  slug: 'made-together',
  href: '/concept-work/made-together',
  title: 'Made Together',
  label: 'Spec campaign for klassy.',
  tags: ['Brand Strategy', 'Social Media', 'PR'],
  summary: 'A seasonal open call for small women-run businesses to co-design a capsule with klassy.' as Copy,

  subtitle: 'A spec campaign for klassy.',
  disclaimer:
    'Made Together is a spec campaign. I created it on my own for a brand I admire, without being hired or asked. I’m not affiliated with Klassy Network.' as Copy,

  brand:
    'klassy. is a women’s clothing brand best known for tops with built-in support, sold mainly to women in their mid-20s to mid-40s and known for standout social media marketing. Founder Natalie Rogers Soto’s video about moving pads into her tops has 8.9 million views.' as Copy,
  brandSlides: [{ n: 3, title: 'Meet klassy, with the founder video' }] as DeckRef[],

  found: {
    intro:
      'klassy’s marketing already works really well. Creators do the talking, the product proves itself on camera, and there’s always something new.' as Copy,
    statsLabel: 'Social audience around klassy, as of December 2026',
    stats: [
      { value: '91%', label: 'Female audience among creators who mention klassy' },
      { value: '67%', label: 'Aged 25 to 44' },
      { value: '60%', label: 'In the US, followed by the UK, Canada and Australia' },
      { value: '2020', label: 'The year klassy last posted on X (@Klassynetwork, 108 followers)' },
    ],
    sources: 'Sources: Beacons, klassy’s X account. Checked December 2026.',
    slides: [
      { n: 5, title: 'Creators do the talking' },
      { n: 6, title: 'The product proves itself on camera' },
      { n: 7, title: 'Always something new' },
    ] as DeckRef[],
  },

  gap: {
    heading: 'The gap',
    body: 'klassy already does most of what I thought of first, so I crossed those ideas off. The gaps I found are collabs that happen once and end, no single place to try klassy on, and press that stays in Orlando.' as Copy,
    slides: [
      { n: 10, title: 'What I ruled out' },
      { n: 11, title: 'The gap' },
    ] as DeckRef[],
  },

  idea: {
    heading: 'An open call for small women-run businesses',
    body: 'Made Together is a seasonal open call for women who run small businesses. Each season, klassy would pick one owner to co-design a capsule with its design team, built around how she works and what she loves to wear. The capsule launches under the owner’s first name, and it hangs in her shop too, so her regulars meet klassy in a place they already trust.' as Copy,
    slides: [
      { n: 12, title: 'The idea' },
      { n: 13, title: 'How it reaches new people' },
    ] as DeckRef[],
  },

  rollout: [
    {
      channel: 'Instagram',
      slide: { n: 15, title: 'Instagram' } as DeckRef,
      body: 'Every post uses a format klassy already does well, like a Park Avenue open-call reel and collab posts with the boutiques that stock it.' as Copy,
    },
    {
      channel: 'TikTok',
      slide: { n: 16, title: 'TikTok' } as DeckRef,
      body: 'Natalie opens the call on her own account, and the pick is revealed on a LIVE with the first capsule piece on TikTok Shop.' as Copy,
    },
    {
      channel: 'The Made Together box',
      slide: { n: 17, title: 'The Made Together box' } as DeckRef,
      body: 'Once the business owner is picked, the capsule goes to popular creators in the same niche, timed so their posts land during launch week.' as Copy,
    },
    {
      channel: 'X, reaching a new audience',
      slide: { n: 18, title: 'X' } as DeckRef,
      body: 'klassy’s X account has been quiet since 2020. In this campaign, X is only for reaching reporters and small business owners.' as Copy,
    },
  ],

  measuring: {
    slide: { n: 19, title: 'What I’d measure' } as DeckRef,
    body: 'Every metric is measured against klassy’s own starting point, so there are no made-up targets. I’d track applications, views, new followers, press placements and capsule sell-through.' as Copy,
  },
};
