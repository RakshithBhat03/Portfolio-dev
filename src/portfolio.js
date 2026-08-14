/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Rakshith Bhat",
  title: "Hi, I'm Rakshith",
  subTitle: emoji(
    "Full-Stack Developer with 4.5 years of experience building scalable web applications and AI-powered solutions using React, Angular, Node.js, and Python. Experienced in agentic AI workflows, RAG pipelines, LLM integrations, real-time features, and AWS cloud services, from architecture through end-to-end product delivery."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1qK6zx8-EJUBlBDQnftLF6V3F238SdPof/view?usp=sharing",
  displayGreeting: true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/RakshithBhat03",
  linkedin: "https://www.linkedin.com/in/rakshithbhat",
  gmail: "rakshith6666@gmail.com",
  display: true
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle:
    "FULL-STACK DEVELOPER WITH EXPERTISE IN AI-POWERED SOLUTIONS AND SCALABLE WEB APPLICATIONS",
  skills: [
    emoji(
      "⚡ Build scalable web applications with React, Angular, Node.js, and modern JavaScript/TypeScript"
    ),
    emoji(
      "⚡ Develop AI-driven solutions and agentic AI workflows using OpenRouter, RAG pipelines, LLMs, and multilingual NLP models"
    ),
    emoji(
      "⚡ Architect microservices and optimize backend performance with Python, Redis, Socket.io, and Docker"
    ),
    emoji(
      "⚡ Integrate third-party APIs and AWS cloud services for seamless data exchange"
    )
  ],

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "TypeScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "Angular",
      fontAwesomeClassname: "fab fa-angular"
    },
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "React",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "Node.js",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "AWS",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "Kubernetes",
      fontAwesomeClassname: "fas fa-dharmachakra"
    },
    {
      skillName: "Helm",
      fontAwesomeClassname: "fas fa-ship"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "MongoDB",
      fontAwesomeClassname: "fas fa-leaf"
    },
    {
      skillName: "SQL",
      fontAwesomeClassname: "fas fa-database"
    }
  ],
  display: true
};

// Education Section

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Atria Institute of Technology",
      logo: require("./assets/images/atriaLogo.png"),
      subHeader: "Bachelor of Technology in Computer Science & Engineering",
      duration: "2016 - 2020",
      desc: "Bangalore, India | CGPA: 7.5",
      descBullets: []
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Frontend",
      progressPercentage: "90%"
    },
    {
      Stack: "Backend",
      progressPercentage: "90%"
    },
    {
      Stack: "Agentic AI / LLMs & RAG",
      progressPercentage: "80%"
    }
  ],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Lead Software Engineer",
      company: "Ez-XBRL Solutions (EcoActiveTech)",
      companylogo: require("./assets/images/ezxbrlLogo.png"),
      date: "April 2023 – Present",
      desc: "Leading full-stack development and AI-powered automation across ESG reporting and financial data workflows.",
      descBullets: [
        "Developed an ESG metrics tracking and reporting platform with interactive dashboards, automated data collection, and carbon-footprint calculations for sustainability teams",
        "Integrated LLM-powered document analysis and report-generation workflows using LangChain, Ollama, and ChromaDB",
        "Built real-time collaboration and notification features with WebSockets and AWS services to support coordinated reporting workflows"
      ]
    },
    {
      role: "Project Engineer",
      company: "Wipro",
      companylogo: require("./assets/images/wiproLogo.png"),
      date: "March 2021 – February 2022",
      desc: "Data analysis, machine-learning pipelines, and backend services for client-facing technology projects.",
      descBullets: [
        "Performed data analysis and developed visualizations to turn client datasets into actionable insights",
        "Built and maintained machine-learning data pipelines for processing, transforming, and validating large datasets",
        "Developed RESTful APIs and microservices to support integrations between data workflows and client applications"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Contributions you have made to other people's open source projects

const openSourceContributions = {
  title: "Open Source Contributions",
  subtitle:
    "PULL REQUESTS I HAVE SHIPPED TO PROJECTS MAINTAINED BY OTHER PEOPLE",
  contributions: [
    {
      repo: "pingdotgg/t3code",
      repoUrl: "https://github.com/pingdotgg/t3code",
      title: "fix(web): align the snoozed thread wake icon",
      description:
        "Corrected the alignment of the wake icon on snoozed threads so it lines up with the surrounding row content.",
      status: "Merged",
      date: "August 2026",
      url: "https://github.com/pingdotgg/t3code/pull/6215"
    },
    {
      repo: "pingdotgg/t3code",
      repoUrl: "https://github.com/pingdotgg/t3code",
      title: "feat(pull-requests): show label descriptions on hover",
      description:
        "Surfaced pull request label descriptions in a hover tooltip so reviewers can read what a label means without leaving the list.",
      status: "Open",
      date: "August 2026",
      url: "https://github.com/pingdotgg/t3code/pull/6576"
    },
    {
      repo: "pingdotgg/t3code",
      repoUrl: "https://github.com/pingdotgg/t3code",
      title:
        "fix(web): pull request action menus no longer show duplicate dividers",
      description:
        "Removed the duplicate separators that appeared in pull request action menus when adjacent menu groups rendered empty.",
      status: "Open",
      date: "August 2026",
      url: "https://github.com/pingdotgg/t3code/pull/6500"
    },
    {
      repo: "NuvioMedia/NuvioDesktop",
      repoUrl: "https://github.com/NuvioMedia/NuvioDesktop",
      title: "fix(desktop): exit macOS fullscreen from a maximized window",
      description:
        "Fixed a macOS window state bug where leaving fullscreen from an already maximized window left the app in an inconsistent size.",
      status: "Open",
      date: "August 2026",
      url: "https://github.com/NuvioMedia/NuvioDesktop/pull/327"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle:
    "FULL-STACK PRODUCTS, BROWSER EXTENSIONS, AND APPLICATIONS BUILT ACROSS ADTECH, MEDIA, SPORTS, AND PRODUCTIVITY",
  projects: [
    {
      image: require("./assets/images/nbaScoresLogo.png"),
      projectName: "NBA Scores",
      projectType: "CHROME EXTENSION",
      projectDesc:
        "Real-time NBA scores and standings Chrome extension built with React 18, TypeScript, Vite, Manifest V3, TanStack Query, Tailwind CSS, shadcn/ui, and Zod. Includes live scoreboard refresh, detailed box scores, conference standings, favorite-team prioritization, timezone-aware date navigation, persistent light/dark themes, and resilient ESPN API fetching with rate limiting and retries.",
      footerLink: [
        {
          name: "View GitHub Repository",
          url: "https://github.com/RakshithBhat03/nba-scores"
        }
      ]
    },
    {
      image: require("./assets/images/excitelDashboardLogo.png"),
      projectName: "Excitel Dashboard",
      projectType: "SELF-HOSTED DASHBOARD",
      projectDesc:
        "Self-hosted broadband usage dashboard for Excitel accounts built with React 19, TypeScript, Vite, Tailwind CSS 4, Recharts, Express, PostgreSQL, Bun, and Docker Compose. Imports usage history from the Excitel self-care API through a scheduled worker, then surfaces billing-month trends, daily usage and session charts, searchable sessions, termination-cause and IP insights, PostgreSQL-backed history, rotating backups, and an Nginx-served deployment.",
      footerLink: [
        {
          name: "View GitHub Repository",
          url: "https://github.com/RakshithBhat03/excitel-dashboard"
        }
      ]
    },
    {
      image: require("./assets/images/nexmoniqLogo.png"),
      projectName: "Nexmoniq",
      projectType: "FREELANCE PROJECT",
      projectDesc:
        "Full-stack SaaS AdTech platform that helps publishers and advertisers turn advertising data into actionable monetization insights. Built with React 19, TypeScript, Supabase, and Three.js, combining interactive dashboards, automated analytics, multi-tenant support, and immersive WebGL experiences.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://nexmoniq.com"
        }
      ]
    },
    {
      image: require("./assets/images/clutchvodsLogo.png"),
      projectName: "Clutch VODS",
      projectType: "PERSONAL PROJECT",
      projectDesc:
        "NBA-focused video-on-demand platform built with React, React Router v6, Redux Toolkit, Tailwind CSS, React Player, Cloudinary, and Mockbee. Supports category-based discovery, authentication, video playback, likes, watch-later and playlist management, related videos, toast feedback, dark mode, and responsive mobile layouts.",
      footerLink: [
        {
          name: "View GitHub Repository",
          url: "https://github.com/RakshithBhat03/clutch-vods"
        }
      ]
    },
    {
      image: require("./assets/images/buzzerbeaterLogo.png"),
      projectName: "Buzzer Beater",
      projectType: "PERSONAL PROJECT",
      projectDesc:
        "Task-focused Pomodoro productivity app built with React, React Router v6, Context, Reducer, custom hooks, localStorage, and interval-based timer logic. Lets users create and manage tasks, configure focus, short-break, and long-break modes, pause or reset sessions, and switch themes based on the active timer.",
      footerLink: [
        {
          name: "View GitHub Repository",
          url: "https://github.com/RakshithBhat03/buzzer-beater"
        }
      ]
    }
  ],
  display: true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE"
  ),
  talks: [],
  display: false
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",
  podcast: [],
  display: false
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My inbox is open for all.",
  number: "9035216305",
  email_address: "rakshith6666@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "RakshithBhat1",
  display: false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  openSourceContributions,
  bigProjects,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
