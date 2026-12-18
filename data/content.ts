// All site copy lives here. Edit text without touching components.

export const site = {
  name: 'Simran Ahuja',
  role: 'Marketing Portfolio',
  description:
    'Simran Ahuja: understanding people, building brands that resonate. Content Designer at Range of View Studios, studying International Business and Marketing at UGA.',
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
  headline: 'Understanding people. Building brands that resonate.',
  byline: [
    'Content Designer at Range of View Studios',
    'Based in Atlanta, GA',
  ],
};

export const bio = [
  'I’m a Content Designer at Range of View Studios (ROV), an Atlanta creative agency working across graphics, video, web, and AI. I write and design content that helps shape the studio’s brand and voice.',
  'Before ROV, I spent three years at Closing the Divide, a nonprofit focused on digital access. I started there at 15 as the person taking notes in the first meeting and eventually grew into Global CMO, leading marketing for a network of over thirty-four country and state branches. Today, I’m a sophomore at the University of Georgia, co-majoring in International Business and Marketing.',
  'I speak English, Hindi, and Marathi, and I’m learning Spanish, so I’m always thinking about how a message lands with people who don’t share the same first language. Off the clock, you’ll find me sewing, crafting, or putting together an outfit I’ll probably post.',
  'I’m interested in brand marketing, PR, and marketing roles where I can combine creativity with consumer insights to help build brands people remember.',
];

export const education = {
  school: 'University of Georgia',
  degree: 'Co-major in International Business and Marketing',
  expected: 'Expected May 2029',
};

// Sits under "My Areas of Expertise".
export const growth =
  'When I don’t know something, I learn it. I taught myself Google Ads to bring in CTD Nigeria’s first online donations. At camp, when an activity wasn’t connecting with the kids, I helped rewrite it to make it more engaging while keeping the core science intact. I’d rather try, get it wrong, and fix it than wait until I’m sure.';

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
    'ROV builds creative identity for other brands, and I help shape how the studio shows up as a brand of its own. Working with the creative team, I write and design content that gives ROV a distinct voice. Watching which pieces got a response and which got scrolled past changed how I write, especially in terms of tone and wording.',
  ],
  quote: 'I used to think our copy should sound like an announcement. Now I think about how it can start a conversation.',
  // Shown under the quote: Instagram's own embed page inside a phone frame. `label` names the post for screen readers.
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
    'At my first Closing the Divide meeting, I was the only person taking notes. The lead noticed and asked me to take charge of communications for Georgia. I was 15, cold-calling and emailing partners for my high school chapter. A year later, I moved into marketing and built the Georgia chapter’s brand presence from scratch across Instagram, Facebook, and LinkedIn, growing Instagram to 400 followers.',
    'As Global CMO, I oversaw CTD’s global social media presence across X, Facebook, Instagram, LinkedIn, and other platforms, while also supporting more than thirty-four country and state branches. To keep a growing international organization connected, I built a spreadsheet-based system to monitor each branch’s activity, identify inactive branches, and coordinate follow-ups.',
    'One of my most hands-on projects came when CTD Nigeria needed to raise funds. I taught myself Google Ads and launched a month-long campaign that brought in the organization’s first online donations. From researching keywords to setting budgets and refining audience targeting, I got to see how much strategy and experimentation go into turning an ad into action.',
  ],
  stats: [
    { value: '15', label: 'Age at my first meeting, as the only one taking notes' },
    { value: '400', label: 'Instagram followers for the Georgia chapter, built from zero' },
    { value: '34+', label: 'Country and state branches supported as Global CMO' },
    { value: 'First', label: 'Online donations in CTD history, generated through a Google Ads campaign' },
  ],
};

export const otherTitle = 'People-First Experience';
export const otherIntro = 'Each of these roles taught me something I use every single day.';

// `body` is the story in order. A `{ lead }` entry is shown as an emphasized pull line, in place.
export const other: { org: string; role: string; dates: string; body: (string | { lead: string })[] }[] = [
  {
    org: 'Michaels Stores',
    role: 'Retail Sales Associate',
    dates: 'May 2026 to present',
    body: [
      'Working with customers every day has taught me how people talk about the things they’re excited about.',
      { lead: 'When someone is passionate about a project, the way they describe what they want and why they want it can tell you more than a brainstorm ever could.' },
      'Customers often come in knowing what they want to create but needing help figuring out how to get there. One customer wanted to sew a new holiday tablecloth, so we planned it together and worked out exactly how much fabric she’d need.',
      'I also take initiative when I notice something needs attention. During quieter hours, I reorganize aisles that have become disorganized. I also took on a backlog of damaged merchandise that had gone unprocessed for up to six months, sorting through the items, clearing the backlog, and making sure everything was properly recorded in the system.',
    ],
  },
  {
    org: 'Club Sci Kidz',
    role: 'Camp Counselor',
    dates: 'Summer 2026',
    body: [
      'I led STEM activities for campers ages 6 to 13, and one week we had them build Eiffel Towers out of spaghetti. Most of the kids were more interested in the marshmallows than the activity, and it took me a minute to see why: they knew what they were supposed to build, but not why they were building it.',
      'So the next week, I tried something different. We watched NASA videos about how astronauts eat, sleep, and brush their teeth to get the kids curious, and before launching solar balloons, we watched a short video on solar and wind energy. By the time we got to the activity, the kids could barely wait to get started.',
      'It changed how I think about communication.',
      { lead: 'Whether you’re teaching a concept or introducing a brand, people pay more attention to what comes next when they have a reason to care.' },
    ],
  },
  {
    org: 'Camp Happy Hearts',
    role: 'Camp Counselor, City of Alpharetta',
    dates: 'Summers 2024 and 2025',
    body: [
      'I worked with campers ages 6 to 13 with mild to moderate special needs. I adjusted how I explained activities based on what each camper understood and how they responded.',
      'One girl often refused to join activities, but she responded well to silly voices and dramatic body movement. I started using those to introduce activities, which made it easier to get her involved.',
      { lead: 'I learned to change my approach when something wasn’t working.' },
      'By the end, getting that same girl excited to participate felt like its own little win.',
    ],
  },
];
