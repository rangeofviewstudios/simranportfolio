// All site copy lives here. Edit text without touching components.

export const site = {
  name: 'Simran Ahuja',
  role: 'Marketing Portfolio',
  description:
    'Simran Ahuja: I study why people love the brands they love, and I build marketing around it. Content Designer at Range of View Studios, studying International Business and Marketing at UGA.',
  // TODO: confirm the production domain before launch.
  url: 'https://simranahuja.com',
  email: 'simranahuja8193@gmail.com',
  phone: '470-970-0779',
  location: 'Atlanta, GA',
  linkedin: 'https://www.linkedin.com/in/simran-ahuja-simranahuja8193/',
  // Photos live in /public. Empty headshot shows a placeholder frame.
  headshot: '/headshot-4.jpg',
};

export const hero = {
  headline: 'I study why people love the brands they love, and I build marketing around it.',
  byline: [
    'Content Designer at Range of View Studios',
    'Based in Atlanta, GA',
  ],
};

export const bio = [
  'I’m a Content Designer at Range of View Studios (ROV), an Atlanta creative agency that works in graphics, video, web and AI. I write and design the posts that show how ROV sounds as a brand.',
  'Before ROV, I spent three years at Closing the Divide, a nonprofit focused on digital access. I joined at 15 and took notes at my first meeting. By the end I was Global CMO, running marketing for more than 34 country and state branches. I’m now a sophomore at the University of Georgia, co-majoring in International Business and Marketing.',
  'I speak English, Hindi and Marathi, and I’m learning Spanish. Switching between languages makes me think about how a message reads to someone whose first language isn’t mine. Off the clock, I’m usually sewing or putting together an outfit I’ll probably post.',
  'I’m looking for internships in brand marketing, PR and marketing, where I can make creative work and see how real customers respond to it.',
];

export const education = {
  school: 'University of Georgia',
  degree: 'Co-major in International Business and Marketing',
  expected: 'Expected May 2029',
};

// Sits under "My Areas of Expertise".
export const growth =
  'Most of what I know, I learned on the job. I picked up Google Ads for the CTD Nigeria campaign. At camp, I rewrote a science activity the kids weren’t into and kept the science the same. I usually try something before I feel ready and fix it as I go.';

export const skills = [
  'Brand Voice and Copywriting',
  'Content Design',
  'SEO and Paid Search (Google Ads)',
  'Community & Partner Outreach (Calls + Email)',
  'Social Media Marketing',
  'Prompt Design and AI Workflows',
];

// Candid shot used as the background of the skills panel.
export const candid = {
  src: '/sim2-writing.jpg',
  alt: 'Simran taking notes by hand beside her laptop at a marble table',
};

// logo: wordmark in /public/logos/tools (Wikimedia Commons / Wikipedia). `name` is the alt text.
// Figma and Sprout Social are PNGs cut from their full logos.
export const tools: { name: string; logo?: string }[] = [
  { name: 'Adobe Creative Suite', logo: '/logos/tools/adobe.svg' },
  { name: 'Canva', logo: '/logos/tools/canva.svg' },
  { name: 'Figma', logo: '/logos/tools/figma-wordmark.png' },
  { name: 'Microsoft 365', logo: '/logos/tools/microsoft.svg' },
  { name: 'Google Workspace', logo: '/logos/tools/google.svg' },
  { name: 'Google Ads', logo: '/logos/tools/googleads.svg' },
  { name: 'HubSpot', logo: '/logos/tools/hubspot.svg' },
  { name: 'Slack', logo: '/logos/tools/slack.svg' },
  { name: 'Sprout Social', logo: '/logos/tools/sproutsocial.png' },
  { name: 'Meta Business Suite', logo: '/logos/tools/meta.svg' },
];

// Logos live in /public/logos, as { src, width, height }.
// Missing for now: Closing the Divide, Michaels, Camp Happy Hearts (City of Alpharetta).
export const rov = {
  org: 'Range of View Studios',
  logo: { src: '/logos/rov-black.png', width: 800, height: 360 },
  role: 'Content Designer',
  dates: 'January 2026 to present',
  body: [
    'ROV builds creative identity for other brands, and I work on how the studio presents itself. With the creative team, I write and design ROV’s own posts. My first carousels were written in a formal, polished voice.',
  ],
  // Set as a pull quote under the paragraph.
  quote: 'For the ATL Postcards series, I wrote the way I’d describe the city to a friend, and that’s how I write for ROV now.',
  // Shown under the text: Instagram's own embed page inside a phone frame. `label` names the post for screen readers.
  works: [
    // newest first (left to right)
    {
      label: 'ATL Postcards',
      href: 'https://www.instagram.com/p/Dgg_fC_ERT1/',
      embed: 'https://www.instagram.com/p/Dgg_fC_ERT1/embed/',
    },
    {
      label: 'Imposter Syndrome',
      href: 'https://www.instagram.com/p/DYfq_yhmno0/?img_index=1',
      embed: 'https://www.instagram.com/p/DYfq_yhmno0/embed/',
    },
    {
      label: 'FIFA World Cup Mixtape',
      href: 'https://www.instagram.com/p/DWead4NjoRq/',
      embed: 'https://www.instagram.com/p/DWead4NjoRq/embed/',
    },
  ],
};

export const ctd = {
  org: 'Closing the Divide',
  role: 'Global CMO',
  sub: 'Digital Access Nonprofit',
  dates: 'August 2022 to December 2025',
  earlier: 'Earlier roles: Georgia Director of Communications, then Georgia Director of Marketing',
  body: [
    'At my first Closing the Divide meeting, I was the only person taking notes. The lead noticed and asked me to run communications for Georgia. I was 15, cold-calling and emailing partners for my high school chapter. A year later I moved into marketing and built the Georgia chapter’s Instagram, Facebook and LinkedIn from nothing. The Instagram reached 400 followers.',
    'As Global CMO, I ran CTD’s social accounts on X, Facebook, Instagram, LinkedIn and other platforms, and supported more than 34 country and state branches. I built a spreadsheet to track each branch’s activity, so I could spot the inactive ones and follow up with them.',
    'When CTD Nigeria needed to raise money, I taught myself Google Ads and ran a month-long campaign. I picked the keywords, set the budget and adjusted the audience targeting as results came in. It brought in the first online donations CTD had ever received.',
  ],
  stats: [
    { value: '15', label: 'Age at my first meeting, as the only one taking notes' },
    { value: '400', label: 'Instagram followers for the Georgia chapter, built from zero' },
    { value: '34+', label: 'Country and state branches supported as Global CMO' },
    { value: 'First', label: 'Online donations in CTD history, generated through a Google Ads campaign' },
  ],
};

export const otherTitle = 'People-First Experience';
export const otherIntro = 'Outside of marketing';

// `body` is the story in order. A `{ lead }` entry is shown as an emphasized pull line, in place.
export const other: { org: string; role: string; dates: string; body: (string | { lead: string })[] }[] = [
  {
    org: 'Michaels Stores',
    role: 'Retail Sales Associate',
    dates: 'May 2026 to present',
    body: [
      'Customers come in excited about a project, and the way they describe it tells me a lot about what they want. Many come in with an idea and need help planning the steps. One customer wanted to sew a new holiday tablecloth, so we planned it together and worked out how much fabric she needed.',
      'During quiet hours, I reorganize aisles that have gotten messy. I also cleared a backlog of damaged merchandise that had sat unprocessed for up to six months. I sorted every item and recorded each one in the system.',
    ],
  },
  {
    org: 'Club Sci Kidz',
    role: 'Camp Counselor',
    dates: 'Summer 2026',
    body: [
      'I led STEM activities for campers ages 6 to 13. One week we had them build Eiffel Towers out of spaghetti, and most of the kids cared more about the marshmallows. They had instructions for the tower and no reason to want to build it.',
      'The next week, I changed the setup. Before the kids launched solar balloons, we watched NASA videos about how astronauts eat, sleep and brush their teeth, then a short video on solar and wind energy. By the time we got to the activity, the kids could barely wait to start.',
    ],
  },
  {
    org: 'Camp Happy Hearts',
    role: 'Camp Counselor, City of Alpharetta',
    dates: 'Summers 2024 and 2025',
    body: [
      'I worked with campers ages 6 to 13 with mild to moderate special needs, and I changed how I explained each activity based on what a camper understood and how they reacted. One girl often refused to join in, but she responded to silly voices and big, dramatic movements. I started introducing activities that way, and by the end of the summer she was excited to take part.',
    ],
  },
];
