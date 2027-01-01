// Everything written on the site lives here. Source: your resume and public GitHub.
export const ME = {
  numbers: [
    ['5,000+', 'students reached'],
    ['10+', 'offline events in 2026'],
    ['3,405', 'LinkedIn followers, up from about 2,000'],
  ],

  journey: [
    { when: 'Dec 2026 to now', role: 'Digital marketing intern', at: 'AtumX', url: 'https://www.atumx.in/' },
    { when: 'Jan 2026 to now', role: 'Community lead', at: 'Sapiens Campus', after: ', formerly CodeSapiens', url: 'https://sapienscampus.in',
      note: 'Took over a student tech community and took it from one or two offline events a year to more than ten. Partners include Notion, MLH, Tamilpreneurship Builds and CodeOn JVM.' },
    { when: 'Jul to Oct 2026', role: 'AI and automation intern', at: 'Actionpackd', url: 'https://actionpackd.com/',
      note: 'Built voice agents and WhatsApp workflows for real estate and other businesses, wired together with around 100 API calls.' },
    { when: 'Jun to Aug 2026', role: 'Sponsorship and outreach', at: 'HackIndia', url: 'https://hackindia.org/',
      note: 'Found sponsors through social channels, community forums and cold email.' },
    { when: 'Oct 2025 to Feb 2026', role: 'Operations administrator', at: 'Dakh Edu', url: 'https://www.dakhedusolutions.in/',
      note: 'Streamlined operations across departments for a 30% efficiency gain.' },
    { when: '2025 to now', role: 'BE, Computer and Communication Engineering', at: 'Sri Sairam Engineering College',
      note: 'Third semester, 9 CGPA. Webmaster of the IEEE TEMS chapter for 2026–27.' },
  ],

  // image: a screenshot in shots/. link: live site or code.
  projects: [
    { title: 'Summer Fest ’26', kind: 'Event website', image: 'shots/fest.webp', link: 'https://code-sapiens-summer-fest.vercel.app',
      text: 'The site for the CodeSapiens Summer Fest: tracks, agenda and registration.' },
    { title: 'FinPulse', kind: 'Finance dashboard', image: 'shots/finance.webp', link: 'https://tazimfinance.vercel.app',
      text: 'Balances, spending spikes, flagged transactions and how long the savings will last.' },
    { title: 'CareSync', kind: 'Saveetha hackathon', image: 'shots/care.webp', link: 'https://care-sync-mu.vercel.app',
      text: 'A ward dashboard that raises an alarm when a patient’s vitals turn critical.' },
    { title: 'Sairam Helper', kind: 'Study hub', image: 'shots/helper.webp', link: 'https://sairam-helper.vercel.app',
      text: 'Notes, question papers, syllabus and a GPA calculator for Sairam students.' },
    { title: 'Sapiens World', kind: 'Community map', image: 'shots/world.webp', link: 'https://sapiens-world.vercel.app',
      text: 'A pixel-art campus you can walk around to discover the community.' },
    { title: 'Meetup Bingo', kind: 'Networking game', image: 'shots/bingo.webp', link: 'https://cam-alumni-meetup-game.vercel.app',
      text: 'A bingo game that gets people talking to each other at community meetups.' },
    { title: 'VOX', kind: 'Voice web experience', link: 'https://github.com/Tazimsheriff/VOX',
      text: 'A cinematic journey through sound, where your voice moves the universe on screen.' },
    { title: 'Meet voice bot', kind: 'Google Meet tool', link: 'https://github.com/Tazimsheriff/TTS-BOT-for-gmeet-',
      text: 'Reads the meeting chat out loud so typed messages get heard.' },
    { title: 'Surakshit', kind: 'Scam checker', link: 'https://github.com/Tazimsheriff/Surakshit',
      text: 'Explains the warning signs in a suspicious message or link in plain words.' },
  ],

  skills: [
    ['AI and agents', 'Voice AI, multi-agent systems, RAG, LLM workflows, computer vision, YOLO, TinyML'],
    ['Robotics and embedded', 'ROS 2, Gazebo, RViz, ZED 2i, SLAM, ESP32, Arduino, NVIDIA CUDA, Linux'],
    ['Software', 'Python, JavaScript, C, C++, Java, React, Node, Express, Tailwind'],
    ['Automation', 'WhatsApp Business API, Meta Graph API, Twilio, webhooks, cron, CRM and ERP integration'],
    ['Community', 'Events, partnerships, sponsorships, volunteers, content and social media'],
    ['Languages', 'English, Tamil, Hindi, Urdu'],
  ],
};
