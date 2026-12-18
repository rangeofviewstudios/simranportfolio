// Writing samples: one page each at /writing/<slug>. Text is used exactly as supplied; do not edit wording.
// The names in the Improv essay were changed on purpose.

export type WritingPiece = {
  slug: string;
  label: string;
  title: string;
  context: string;
  takeaway: string;
  date: string;
  credit: string;
  note?: string;
  photo?: { src: string; width: number; height: number; alt: string };
  original?: string; // shown as "Originally published in the FCS IA Beacon" after the text
  body: string[];
  worksCited?: string[];
};

export const writing: WritingPiece[] = [
  {
    "slug": "titans-of-cnc",
    "label": "Company feature",
    "title": "Titans of CNC: Empowering the Future of American Manufacturing",
    "context": "A feature on a Dallas manufacturer and its student outreach, written after an Innovation Academy student’s spring break visit.",
    "takeaway": "Turns a site visit into a short brand story with a clear next step for the reader.",
    "date": "May 2025",
    "credit": "Published in May 2025.",
    "body": [
      "Dallas, Texas – Titans of CNC, a manufacturing company based in Dallas, Texas, is making waves in the world of machining and manufacturing.",
      "During Spring Break, IA student Riley Johnson embarked on an unforgettable adventure to Titans of CNC. Having followed their videos for quite some time, he was thrilled to witness their operations firsthand.",
      "Titans of CNC’s mission extends beyond machines. They have a robust outreach program aimed at teaching the younger generation about machining and manufacturing. By fostering skills and knowledge, they contribute to the growth of American manufacturing.",
      "At the heart of Titans of CNC lies CNC machining – computer numeric control machining. This automated process allows for precise cuts and builds. Imagine intricate designs coming to life with unparalleled accuracy.",
      "Among the impressive machines Riley encountered, the CP 6000 stood out. Manufactured by Heller, this 5-axis milling-turning machine is colossal. Its capabilities extend beyond traditional machining, enabling complex geometries and efficient production.",
      "We would like to thank Kylie Granno, head of strategic partnerships at Titans of CNC, for making this happen, and Riley Johnson for sharing his experience with us. Check out Titans of CNC at https://titansofcnc.com/ !"
    ]
  },
  {
    "slug": "arcade-wise-student-spotlight",
    "label": "Profile piece",
    "title": "Student Spotlight: Arcade Wise Explores the Future of Computing",
    "context": "A profile of a student’s summer in computer science research, written for the FCS Innovation Academy Beacon.",
    "takeaway": "Explains an experimental computing idea in plain language, using the student’s own words.",
    "date": "August 2024",
    "credit": "Originally published in the FCS IA Beacon, August 29, 2024.",
    "photo": {
      "src": "/writing/arcade-wise.jpg",
      "width": 1320,
      "height": 990,
      "alt": "Three Strange Loop attendees wearing conference badges, smiling together in an ornate hotel lobby."
    },
    "original": "https://beacon2.fcsia.com/student-spotlight-arcade-wise-explores-the-future-of-computing/",
    "body": [
      "Innovation Academy student Arcade Wise recently had the opportunity to explore the cutting-edge world of computer science through quite a few unique experiences. Over the summer, Arcade visited St. Louis for the Strange Loop conference, visited New York to learn more about Folk Computer, started a new internship, and took part in the BridgeUp STEM program.",
      "One of the highlights of Arcade’s summer was attending the Strange Loop conference, a gathering of computer scientists and programmers focused on the more experimental and academic aspects of the field. Arcade had the opportunity to gain experience about cutting-edge research, such as new voice interfaces for typing and alternative computing models. “You could do indent and open parentheses and other things that you normally can’t do with a normal dictate feature and is a much more convenient way to make editing code with your voice,” explained Arcade. Their experience at the Strange Loop conference has catalyzed further learning and connected them with people who shared the same interests and knowledge base. This led to them taking a trip to New York to connect with the folks at Folk Computer.",
      "Folk Computer is a groundbreaking concept that challenges traditional notions of individual computing devices. Instead of relying on personal laptops or desktops, the project aims to create a more collaborative and interactive computing experience. Imagine a system where multiple people can work together on a shared computer, arranging programs physically on a table and interacting with them in real time. Arcade was particularly impressed by the innovative use of physical objects to stand for digital programs. “We can do new things,” explained Arcade. “I could have a screenshot program that uses a little origami button to activate the screenshot, and I can put that together with my little PDF viewer program that is just an actual PDF because you could just print it out and use it on the table.” And all of this without pressing a button or looking at a screen!",
      "Arcade also had the opportunity to take part in BridgeUp STEM, which is a program that provides female and gender non-conforming students with the opportunity to further their STEM knowledge at Georgia Tech. They took part in a summer coding class for BridgeUp students and went on to complete a collegiate-level study in the field of HCI, or human-computer interaction.",
      "Arcade’s experience this summer has connected them to opportunities- including their new job. They are currently working on a project at a company that involves developing a video conferencing solution. While the work may be more mundane than the cutting-edge research they encountered at Strange Loop, Arcade is excited to apply their skills and knowledge to real-world problems."
    ]
  },
  {
    "slug": "robotics-symposium",
    "label": "Event recap",
    "title": "Sportsmanship Beyond Sports: Robotics Team Hosts First Symposium",
    "context": "A recap of Innovation Academy’s robotics team at its first regional symposium, written for the FCS Innovation Academy Beacon.",
    "takeaway": "Builds the whole story around one theme and backs it with a concrete example.",
    "date": "October 2024",
    "credit": "Originally published in the FCS IA Beacon, October 31, 2024.",
    "photo": {
      "src": "/writing/robotics-symposium.jpg",
      "width": 1320,
      "height": 660,
      "alt": "The front entrance of Innovation Academy, a three-story red brick school building with white columns and a flagpole."
    },
    "original": "https://beacon2.fcsia.com/sportsmanship-beyond-sports-robotics-team-hosts-first-symposium/",
    "body": [
      "Earlier this month, Innovation Academy’s robotics team attended the First Symposium, an event focused on fostering collaboration, learning, and community support within the local robotics circuit. The symposium, organized by a selected host team, this year Lambert High School, featured a series of sessions led by mentors, students, and coaches from various schools in the area. Participants had the opportunity to dive into specialized topics related to robotics, such as competition logistics, autonomous systems, electrical engineering, and scouting strategies. Each session was designed to offer practical knowledge and hands-on tips for teams, parents, and students alike. One of the standout workshops was led by David Hightower from our school’s team, who showcased the workings of the team’s machine shop.",
      "The robotics team here at IA not only supports our team but also serves as a resource for other teams in need of assistance. “Our leadership discussed how we can use our resources to help other teams, especially when they have equipment failures,” said Raj Chavda. When a nearby team’s chop saw broke down, our machine shop stepped in to help them cut parts until we were able to finish helping them repair the equipment. This kind of mutual aid reflects the heart of the event: collaboration and support, not just competition. The spirit of sportsmanship was palpable throughout the symposium. “It’s about everyone helping each other out,” continued Raj. The robotics community thrives on sharing knowledge and lending a hand, reinforcing that the lessons learned here extend far beyond the field of competition. This First Symposium marks the beginning of a new tradition that will continue to push the boundaries of what it means to be a robotics team. Through cooperation and shared resources, teams are building something even greater: a community grounded in respect and collaboration, embodying true sportsmanship beyond sports."
    ]
  },
  {
    "slug": "improv-at-gsu",
    "label": "Personal essay",
    "title": "Improv at GSU: A Night of Laughter and Learning",
    "context": "A first-person account of a campus improv meeting, from a class essay, with names changed.",
    "takeaway": "Shows the voice and scene-setting I bring to casual, personality-driven content.",
    "date": "December 2025",
    "credit": "Essay written for English 1101, December 2025.",
    "note": "Names in this essay have been changed.",
    "body": [
      "I walked into Classroom South on the sixth floor of GSU’s building, five minutes late, clutching my bag and trying not to disrupt the small crowd already gathered. The room was a smaller, stadium-style lecture hall, with rows of seats that sloped down toward a central open area. The participants were already standing at the bottom in a loose circle, chatting and laughing quietly among themselves.",
      "Jordan, the leader of the improv group, spotted Maya and me immediately. “You are late!” he called out, his voice booming with exaggerated mock annoyance. Then, recognizing our unfamiliar faces, he softened and smiled. “Oh, wait! Y’all are new! My apologies! I’m Jordan.” His warmth immediately made the room feel less intimidating, and we stepped into the circle, slightly nervous but curious.",
      "The first exercise was simple: practice being loud. We were encouraged to project our voices and fill the entire lecture hall with sound. At first, it felt strange and almost embarrassing, and I noticed Maya giggle beside me. Others exchanged awkward laughter as they struggled to meet Jordan’s high-energy standards. I regretted forgetting my water bottle. But gradually, as I embraced the exercise, I felt a sense of exhilaration. My voice carried; my confidence grew. By the time we moved on to the next activity, the tension had lifted, replaced by laughter.",
      "Next came the name game, a standard icebreaker where we had to say our names with energy and remember those of our fellow participants. Some people, like Maya, were shy and quiet, but as the game progressed, even the more hesitant participants found themselves speaking louder and more confidently.",
      "The games became progressively more absurd, starting with handing each other imaginary items “brought out” by Jordan. Someone passed me a massive, steaming bread bowl like it weighed twenty pounds; another person pretended to hand off an aggressively fizzy Red Bull that “spilled” everywhere the moment you touched it. The humor was contagious, and before long, everyone was fully engaged.",
      "The TV game followed, where one person described a “channel,” and three others acted out the scene. The chaos escalated quickly. In one round, a participant dressed as Spider-Man dramatically ripped off their mask in the middle of a Candy Land battlefield, as if revealing their identity to a crowd of gumdrop soldiers. Because absurdity had already become the norm, the moment didn’t feel random; it felt like the natural next step.",
      "Then came the rap game, where we had to spontaneously create rhymes. I stumbled at first, but by the third attempt, I was jumping around, gesturing wildly, laughing along with everyone else. The final activity was a “pitch and act it out” scenario, where we improvised short scenes. I felt completely immersed, energized, and unselfconscious.",
      "It was during this last activity that Maya stepped forward to make her pitch, and I ended up standing “out in front” with her and a couple of others, waiting our turn. When it was finally Maya’s moment, she pitched her idea to Dana, a sophomore and one of the group’s regulars, who was playing the director. Maya’s character was a writer trying to sell a movie about someone who desperately wanted to be a singer but was an absolutely terrible one, and whose only way onto a stage was by sabotaging every good performer around them. The premise alone made me snicker.",
      "As soon as the scene started, Dana pretended to be an actually good singer while Maya immediately jumped into “Let It Be” by The Beatles, doing everything in her power to “sabotage” Dana’s performance. Dana sang earnestly, and Maya kept interrupting with chaotic, off-key lines and dramatic flailing that made it look like she was physically trying to derail the song. Everyone lost it. What should’ve been awkward was just straight-up hilarious. By the end, the whole room was laughing and clapping. Maya’s ridiculous idea had completely landed.",
      "By the end of the meeting, Jordan called time and took attendance. Maya and I exchanged contact information with him so we could return. The meeting had left us buzzing, caught between exhaustion and exhilaration. We left the classroom and walked toward Piedmont Central when we spotted Dana, a sophomore we both knew. We waved, and she joined us to grab dinner at the dining hall.",
      "Over our plates of food, the conversation naturally turned to improv. Dana smiled and said, “I’ve been doing improv for about a year. I loved theater in high school, but improv is different. It’s unpredictable, fun, and full of weird, wonderful people.” Maya nodded, adding, “It’s definitely a bit intimidating at first, but once you get into it, it’s actually really freeing.” I laughed, recalling my own nervous flailing during the pitch-and-act game. Dana leaned in and said, “Honestly, it’s a really safe space. You can be yourself, make mistakes, and no one judges you.” Her words stuck with me. It wasn’t just about being loud or funny. It was about trust, connection, and daring to try.",
      "Participating in improv had more than just personal benefits. According to Clay Drinko, Ph.D., writing for Psychology Today, improv can improve creativity, reduce social anxiety, and increase confidence, all of which I experienced firsthand during the session (Drinko). The New York Improv Theater also notes that improv helps with social-emotional growth, collaboration, and communication skills, valuable tools not just for the stage but for everyday life (New York Improv Theater). My experience aligned perfectly with these findings. The laughter, the games, the shared energy: it all contributed to an environment that encouraged risk-taking, self-expression, and community-building.",
      "The humor and absurdity of the games were not just entertainment. They demonstrated how creativity and spontaneity can foster social cohesion. People who might not normally speak up in a classroom setting suddenly found themselves confidently performing, reacting, and collaborating. Observing these dynamics, I saw a microcosm of society at large: spaces where people feel safe, encouraged, and supported enable growth and expression. It is in these moments that culture thrives, not through rigid rules or structures, but through shared experiences that allow for individuality and connection to coexist.",
      "Reflecting on the evening, I realized that the value of improv extends beyond the laughter. It offers lessons in presence, adaptability, and empathy. By watching others, interacting, and performing, I experienced firsthand the social benefits that researchers and theater professionals describe. Maya’s shy giggles transformed into bold participation, my initial nervousness gave way to energetic engagement, and Dana’s insight reminded me that community and trust are at the heart of the experience. These dynamics mirror broader societal principles: support, collaboration, and play are not trivial, they are essential to human connection.",
      "As I walked home later that night, I could still hear echoes of laughter and imagined dialogues swirling around in my mind. Improv at GSU had been more than an event; it was a glimpse into how people navigate creativity and community. It highlighted the joy of spontaneity, the bonds formed through shared absurdity, and the courage required to step into a space where anything could happen. For me, it reinforced a simple but powerful insight: sometimes, the best way to understand people, and even yourself, is to improvise."
    ],
    "worksCited": [
      "Drinko, Clay, Ph.D. “7 Research-Backed Benefits of Improv Comedy.” Psychology Today, 1 Apr. 2023, https://www.psychologytoday.com/us/blog/play-your-way-sane/202303/7-research-backed-benefits-of-improv-comedy.",
      "New York Improv Theater. “Improv Comedy: The Unexpected Superpower for Gifted & Talented Students’ Social-Emotional Growth.” New York Improv Theater, 10 July 2024, https://newyorkimprovtheater.com/2024/07/10/improv-comedy-the-unexpected-superpower-for-gifted-talented-students-social-emotional-growth/.",
      "Anonymous “Dana”, personal interview, October 10, 2025."
    ]
  }
];
