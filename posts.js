/*
  EDIT YOUR PROFILE HERE
  ----------------------
  PROFILE.photo   Your DP. Put a photo in this folder (e.g. "dp.jpg") and write its name here.
                  Empty = "PJ" monogram.

  POSTS           The works list: one tile per category. Tapping a tile opens its slides.
    title         Full name, shown on the post and in messages.
    label         Short name printed on the tile (it has to fit in a small square).
    cover         The tile image in the covers/ folder (portrait 3:4, 810 x 1080 or larger).
    color         Background colour of text slides.
    ratio         Shape of the opened post on phones, e.g. "1/1", "4/5", "16/10".
    about         true = shown under the third (About) tab instead of in the works grid.
    slides        What opens on tap. Two kinds:
                    image slide: { file: "name-in-work-folder.webp", title: "", text: "" }
                    text slide:  { heading: "", sub: "", lines: ["", ""] }
                  Add link: "https://..." to an image slide to show a "Visit website" button.

  BRANDS          The circles on the Home screen. Each brand opens a story of the work you did for it.
                  logo    image in the brands/ folder (square, white background). Empty = a coloured
                          monogram is drawn from "mono" and "tone".
                  slides  Any mix of:
                            text:   { heading: "", sub: "", lines: ["", ""] }
                            picture:{ file: "name-in-work-folder.webp", title: "", text: "" }
                            video:  { video: "name-in-work-folder.mp4", title: "", text: "" }
                  To add a story to a brand, add a slide to its list. New brand: copy one block.

  HIGHLIGHTS      The round circles under the buttons. Tapping one opens a full-screen story with
                  progress bars. Each slide: { heading, sub, lines: [], links: [{ kind }] }.
                  from: "experience" reuses the slides of that post, so the text lives in one place.
                  Link kinds: "call", "whatsapp", "email", "cv", "dm" (opens the message screen).

  likes           On a post: the number of likes shown when nobody has liked it yet. Visitors add 1
                  by tapping the heart or double-tapping. Their like is saved in their own browser,
                  so the total is not shared between visitors. Leave it 0 to show "Be the first to
                  like this", or put your real Instagram like count.

  REELS           The reels on the Reels screen, one per reel.
                  poster   still image in work/ (shown until the video loads, and if there is none)
                  video    video file in work/, e.g. "falafel.mp4". Vertical 9:16, under about 8 MB,
                           H.264 .mp4 plays everywhere. Empty = the still image is shown instead.
                  views    text shown on the reel, e.g. "600K views"
                  likes    starting likes, same as for posts
*/
window.PROFILE = {
  photo: "dp.webp?1",
  username: "prathamjoshi",
  name: "Pratham Joshi",
  role: "Marketing Manager",
  bio: "Crafting considered brand experiences for businesses across industries in the UAE. Strategy, content, paid media and digital, brought together under one roof",
  place: "📍 Dubai",
  location: "Dubai, UAE",
  phone: "+971 50 9696 324",
  email: "prathamjoshiom@gmail.com",
  cv: "Pratham-Joshi-CV.pdf",
  stats: [
    { value: "4.5+", label: "years" },
    { value: "15+", label: "brands" },
    { value: "4", label: "industries" },
  ],
};

window.POSTS = [
  {
    id: "websites", likes: 0, cover: "websites-wall-4.webp", nolabel: true, label: "Web Studio", title: "Website development", ratio: "4/5", color: "#16233f",
    caption: "Seven websites, shown the way people actually see them: on a laptop and on a phone. Real estate, travel and Web3.",
    tags: ["webdesign", "websitedevelopment", "uiux", "realestatemarketing", "dubaibusiness"],
    slides: [
      { file: "mock-web-luxuryone.webp", title: "Luxury One Real Estate", caption: "Luxury One Real Estate: a Dubai property website, on laptop and phone.", text: "Dubai real estate website" },
      { file: "mock-web-houseoftrust.webp", title: "House Of Trust Real Estate", caption: "House Of Trust Real Estate: a black and white property website, on laptop and phone.", text: "Real estate website" },
      { file: "mock-web-desertplanners.webp", title: "Desert Planners Tourism", caption: "Desert Planners: tours and holiday booking, on laptop and phone.", text: "Tours and holiday booking website" },
      { file: "mock-web-otp.webp", title: "Online Travel Planner", caption: "Online Travel Planner: a travel website with a CRM behind it.", text: "Travel website and CRM" },
      { file: "mock-web-smartchain.webp", title: "Smart Chain", caption: "Smart Chain: a technology company website, on laptop and phone.", text: "Technology company website" },
      { file: "mock-web-aqarchain.webp", title: "AqarChain", caption: "AqarChain: real estate tokenisation, on laptop and phone.", text: "Real estate tokenisation website" },
      { file: "mock-web-sokos.webp", title: "Sokos.io", caption: "Sokos.io: an NFT marketplace website, on laptop and phone.", text: "NFT marketplace website" },
    ],
  },
  {
    id: "apps", likes: 0, cover: "apps-wall-4.webp", nolabel: true, label: "App Studio", title: "Apps & software development", ratio: "4/5", color: "#1d2740",
    caption: "Vault, Continuum, Roast & Ritual, Pulse and Radar24.",
    tags: ["appdevelopment", "mobileapp", "uidesign", "fintech", "productdesign"],
    slides: [
      { file: "app-vault-3.webp", title: "Vault", caption: "Vault: a personal budgeting app.", text: "Personal budgeting app" },
      { file: "app-continuum-3.webp", title: "Continuum", caption: "Continuum: an encrypted vault for your accounts, opened only by people you trust.", text: "Encrypted vault with trusted guardians" },
      { file: "app-roast.webp", title: "Roast & Ritual", caption: "Roast & Ritual: coffee ordering and rewards in one app.", text: "Coffee ordering and rewards app" },
      { file: "app-pulse.webp", title: "Pulse", caption: "Pulse: gym membership and workouts in one app.", text: "Gym membership and workout app" },
      { file: "app-radar.webp", title: "Radar24", caption: "Radar24: a live flight tracking app concept.", text: "Live flight tracking app concept" },
    ],
  },
  {
    id: "branding", likes: 0, cover: "branding-wall-5.webp", nolabel: true, label: "Create Brands", title: "Branding", ratio: "4/5", color: "#1a342c",
    caption: "Brand mockups for House Of Trust, Luxury One and Online Travel Planner, plus five brand concepts: Soilora, Tiltwave, Northrung, Pulsora and Fundlark.",
    tags: ["branding", "brandidentity", "brandmockup", "socialmediadesign", "graphicdesign"],
    slides: [
      { file: "brand2-hot.webp", title: "House Of Trust", caption: "House Of Trust: brand mockup with business cards, mobile site and campaign visuals.", text: "Brand mockup", tags: ["houseoftrust", "branding", "brandmockup", "socialmediadesign", "graphicdesign"] },
      { file: "brand2-lux.webp", title: "Luxury One", caption: "Luxury One: brand mockup with billboard, mobile site and campaign visuals.", text: "Brand mockup", tags: ["luxuryone", "branding", "brandmockup", "socialmediadesign", "graphicdesign"] },
      { file: "brand2-otp.webp", title: "Online Travel Planner", caption: "Online Travel Planner: brand mockup with boarding pass, mobile site and campaign visuals.", text: "Brand mockup", tags: ["onlinetravelplanner", "branding", "brandmockup", "socialmediadesign", "graphicdesign"] },
      { file: "brand2-soilora.webp", title: "Soilora", caption: "Soilora: brand concept for a farming business.", text: "Brand concept", tags: ["brandconcept", "agriculture", "brandidentity", "socialmediadesign", "graphicdesign"] },
      { file: "brand2-tiltwave.webp", title: "Tiltwave", caption: "Tiltwave: brand concept for a creative agency.", text: "Brand concept", tags: ["brandconcept", "creativeagency", "brandidentity", "socialmediadesign", "graphicdesign"] },
      { file: "brand2-northrung.webp", title: "Northrung", caption: "Northrung: brand concept for a consulting firm.", text: "Brand concept", tags: ["brandconcept", "consulting", "brandidentity", "socialmediadesign", "graphicdesign"] },
      { file: "brand2-pulsora.webp", title: "Pulsora", caption: "Pulsora: brand concept for a health and wellness service.", text: "Brand concept", tags: ["brandconcept", "healthcare", "brandidentity", "socialmediadesign", "graphicdesign"] },
      { file: "brand2-fundlark.webp", title: "Fundlark", caption: "Fundlark: brand concept for a savings app.", text: "Brand concept", tags: ["brandconcept", "fintech", "brandidentity", "socialmediadesign", "graphicdesign"] }
    ],
  },
];

window.REELS = [];

window.BRANDS = [
  { id: "b-fairmont", name: "Fairmont Bab Al Bahr", short: "Fairmont", logo: "fairmont.webp", color: "#1c1b24",
    slides: [
      { file: "b-fairmont-1.webp" },
      { file: "b-fairmont-2.webp" },
      { file: "b-fairmont-3.webp" },
      { video: "b-fairmont-video.mp4", ms: 15000 },
    ] },
  { id: "b-marcos", name: "mpwsteakhousead", short: "MPW Steak", logo: "mpw.webp", color: "#1f1712",
    slides: [
      { file: "b-marcos-1.webp" },
      { file: "b-marcos-2.webp" },
    ] },
  { id: "b-tendeal", name: "Tendeal", short: "Tendeal", logo: "tendeal.webp?3", poster: "b-tendeal-poster.webp", color: "#2a2216",
    slides: [
      { video: "b-tendeal-1.mp4", ms: 15000 },
      { video: "b-tendeal-2.mp4", ms: 15000 },
    ] },
  { id: "b-cafesushi", name: "Café Sushi", short: "Café Sushi", logo: "cafesushi.webp?2", color: "#1a1612",
    slides: [
      { file: "b-cafesushi-1.webp" },
      { file: "b-cafesushi-2.webp" },
      { file: "b-cafesushi-3.webp" },
    ] },
  { id: "b-marcospizza", name: "Marco's Pizza", short: "Marco's Pizza", logo: "marcos.webp", color: "#1c2a2c",
    slides: [
      { file: "b-marcospizza-1.webp" },
      { video: "b-marcospizza-2.mp4", ms: 8400 },
      { video: "b-marcospizza-3.mp4", ms: 8400 },
    ] },
  { id: "b-mazaj", name: "mazajbabalbahr", short: "Mazaj", logo: "mazaj.webp", color: "#16201a",
    slides: [
      { file: "b-mazaj-1.webp" },
      { file: "b-mazaj-2.webp" },
      { video: "b-mazaj-3.mp4", ms: 15000 },
      { video: "b-mazaj-4.mp4", ms: 14400 },
    ] },
  { id: "b-allo", name: "Allo Beirut", short: "Allo Beirut", logo: "allo.webp", color: "#2a1a22",
    slides: [
      { file: "b-allo-1.webp" },
      { video: "b-allo-2.mp4", ms: 15000 },
      { video: "b-allo-3.mp4", ms: 15000 },
    ] },
];

window.HIGHLIGHTS = [
  {
    id: "hl-experience", story: true, cover: "experience-wall-3.webp", nolabel: true, label: "Experience", icon: "briefcase", title: "Experience", ratio: "4/5", color: "#17181b",
    slides: [
      { heading: "Marketing Manager", sub: "Luxury One Real Estate · Oct 2024 to present", lines: ["Led marketing and brand strategy", "Managed social media and website development", "Created, shot and edited marketing content", "Managed paid ads, lead generation and CRM", "Optimised campaigns and lead conversions"] },
      { heading: "Social Media Marketing Manager and UI/UX Designer", sub: "Smart Chain Group · Jan 2023 to Sep 2024", lines: ["Brands: Smart Chain, AqarChain and Sokos.io", "Social media and digital branding across three brands", "Content and campaigns for Web3, NFT and real estate", "Designed websites and UI/UX interfaces", "Supported brand growth and community engagement"] },
      { heading: "Social Media Marketing Manager", sub: "Fairmont Bab Al Bahr, Abu Dhabi · Jan to Dec 2022", lines: ["Social media content for a luxury hospitality brand", "Promotional content for hotel outlets, dining and events", "Coordinated photoshoots and digital campaigns", "Strengthened brand visibility and engagement"] },
    ],
  },
  {
    id: "hl-skills", story: true, cover: "skills-wall-3.webp", nolabel: true, label: "Skills", icon: "bolt", title: "Skills", ratio: "4/5", color: "#272140",
    slides: [
      { heading: "Brand and strategy", lines: ["Digital marketing strategy", "Brand management", "Multi-brand management", "Marketing project management"] },
      { heading: "Paid and leads", lines: ["Performance marketing and Meta Ads", "Lead generation and conversion optimisation", "CRM management", "Campaign management and analytics"] },
      { heading: "Content", lines: ["Content creation and strategy", "Social media management", "Photography and videography", "Video editing"] },
      { heading: "Web, design and AI", lines: ["Website development", "UI/UX design", "SEO and digital branding", "Marketing automation and AI tools"] },
    ],
  },
  {
    id: "brands", story: true, cover: "brands-wall-3.webp", nolabel: true, label: "Brands", ratio: "4/5", title: "Brands", icon: "star", color: "#4a3018",
    slides: [
      { heading: "Real estate and investment", sub: "Brands I have worked with", lines: ["Luxury One Real Estate", "House Of Trust Real Estate", "AqarChain", "Talc Investment"] },
      { heading: "Hospitality and food", lines: ["Fairmont Bab Al Bahr", "Marco Pierre White Steakhouse & Grill", "Mazaj Bab Al Bahr", "Qalat Baalbak", "Allo Beirut", "Café Sushi", "Marco's by Marco Pierre White", "Guilt-Free Pâtisserie"] },
      { heading: "Web3 and tech", lines: ["Smart Chain", "Sokos.io", "Shozon", "Tendeal"] },
      { heading: "Travel and tourism", lines: ["Desert Planners Tourism", "Online Travel Planner", "Mehta Tours"] },
      { heading: "Brand identities", lines: ["Mono Blanco", "Ourvita"] },
    ],
  },
  {
    id: "education", story: true, cover: "education-wall-3.webp", nolabel: true, label: "Education", ratio: "4/5", title: "Education", icon: "cap", color: "#1a342c",
    slides: [
      { heading: "Bachelor of Engineering", sub: "Computer Engineering", lines: ["ITM (SLS) Baroda University", "Jan 2019 to Dec 2022"] },
      { heading: "Technical skills", lines: ["Website development", "UI/UX design", "Marketing automation and AI tools"] },
    ],
  },
];
