// ============================================================
// 🎨 JONATHAN'S PORTFOLIO DATA FILE
// ============================================================
// HOW TO EDIT: Change any text below to update the website.
// RULES:
//   - Keep text inside the quotes " "
//   - Don't delete commas , or curly braces { }
//   - Save the file after editing
// ============================================================

export const personalInfo = {
  name: "Jonathan C. Cervantes",
  tagline: "Graphic & Visual Designer",
  bio: "A creative and formally-educated Graphic Designer with a Bachelor of Science in Computer Science and 1+ years of corporate experience in marketing and branding. I create compelling digital and print collateral while maintaining strict brand consistency across various platforms — combining a fresh, modern design perspective with a technical foundation.",
  email: "jonathancolasito.cervantes@gmail.com",
  phone: "09392002475",
  location: "Taguig City, Philippines",
  image: "/projects/visual.png",// 🖼️ Replace with your actual photo path inside /public folder
  photo: "/photo.png",
  socials: {
    // Replace # with your actual links
    behance: "https://behance.net/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    facebook: "https://facebook.com/yourusername",
  },
};

export const workExperience = [
  {
    id: 4,                        // ← Keep unique numbers (1, 2, 3...)
    company: "RocketFix PH",      // ← Company name
    role: "Photo Editor",       // ← Your role
    period: "February 2026 – Present",// ← Time period
    description: "As a Photo Editor at Rocketfix Editing Services, I provide professional, high-quality image editing solutions for a global clientele, specializing in portraits for families, couples, and individuals.", // ← Job description
    tags: ["Photo Editing", "Photo Manipulation", "AI Assisted Editing"],   // ← Skills used (comma separated)
  },
  {
    id: 1,
    company: "International Marketing Group",
    role: "Graphic Artist",
    period: "December 2024 – February 2026",
    description:
      "Created social media posting materials, participated in production for a major company event, designed event logos, digital collaterals, merchandise, and bus wraps. Handled UI/UX design for company website using Photoshop and Adobe XD. Produced billboards, pull-up banners, and motion graphics for social media.",
    tags: ["Photoshop", "Adobe XD", "UI/UX", "Print Design", "Motion Graphics"],
  },
  {
    id: 2,
    company: "Elinnov Technologies, Inc.",
    role: "Software Engineer — Intern / Part-time",
    period: "February 2024 – June 2024",
    description:
      "Assisted the team with front-end development using WordPress and Adobe Experience Manager. Handled data recordings and created demo data for QA testing.",
    tags: ["WordPress", "Adobe Experience Manager", "Front-End", "QA"],
  },
  {
    id: 3,
    company: "Upwork & Fiverr",
    role: "Freelance Illustrator",
    period: "July 2023 – December 2024",
    description:
      "Illustrated sequential art and comics for international clients, covering coloring, screen tones, and backgrounds.",
    tags: ["Comic Art", "Illustration", "Screen Tones", "Digital Art"],
  },
];

export const projects = [
  {
    id: 1,
    title: "Puppy My Face — Comic Project",
    category: "Illustration",
    description:
      "A one-shot horror story comic with screen tones and a colored cover, completed as a Fiverr commission.",
    period: "September 2024 – October 2024",
    // 🖼️ Add image paths inside /public/projects/ folder
    image: "/projects/illustration.jpg",
    tags: ["Comic", "Illustration", "Horror", "Screen Tone"],
    link: "#", // Replace with live link or Behance link
  },
  {
    id: 2,
    title: "KickHigh Creative",
    category: "Logo Design",
    description:
      "Design a dynamic, memorable logo and cohesive brand identity system that reflects KickHigh Creative’s innovative and energetic approach to creative services.",
    period: "August 2023 – February 2024",
    image: "/projects/kh-logo.jpg",
    tags: ["Logo Design", "Brand Identity", "Visual Design"],
    link: "https://www.behance.net/gallery/245837969/LOGOfolio/modules/1420457253",
  },
  {
    id: 3,
    title: "ACSTATE Shirt Design",
    category: "Brand & Print",
    description:
      "Illustrated 2 separate-year shirt designs for ACSTATE — the 2024 and 2025 editions.",
    period: "2024 – 2025",
    image: "/projects/acstate-shirt.jpg",
    tags: ["Apparel Design", "Illustration", "Branding"],
    link: "https://www.behance.net/gallery/241192035/Design-Portfolio-2024-2025",
  },
  // ➕ ADD MORE PROJECTS BELOW — copy the block above and paste it here
];

export const skills = {
  competent: ["Graphic Design", "Digital Sequential Art", "UI/UX Design"],
  familiar: [
    "Video Editing",
    "Front-End Web Design",
    "WordPress / Elementor",
    "Computer Systems Servicing",
    "Adobe Experience Manager",
    "HubSpot",
    "Wix",
    "MySQL Database",
    "Python",
    "Java",
    "C#",
    "React.js",
  ],
};

export const tools = {
  proficient: [
    { name: "Adobe Photoshop", icon: "Ps" },
    { name: "Adobe Illustrator", icon: "Ai" },
    { name: "Figma", icon: "Fig" },
    { name: "Adobe XD", icon: "XD" },
    { name: "Canva", icon: "Cv" },
    { name: "Power Director", icon: "PD" },
    { name: "Capcut", icon: "Cc" },
    { name: "IbisPaint", icon: "Ib" },
  ],
  acquainted: [
    { name: "Canva Affinity", icon: "Ca" },
    { name: "Adobe Premiere Pro", icon: "Pr" },
    { name: "Adobe After Effects", icon: "Ae" },
    { name: "Adobe InDesign", icon: "Id" },
  ],
};

export const education = [
  {
    id: 1,
    school: "Taguig City University",
    degree: "Bachelor of Science in Computer Science",
    period: "2019 – 2024",
  },
  {
    id: 2,
    school: "Gen. Ricardo Papa Sr. Memorial Highschool – Annex",
    degree: "Tech-Voc Information Communication Technology",
    period: "2018 – 2020",
  },
];
