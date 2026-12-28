import type { Content } from "./types";

/**
 * The site's starting content. It is shown until Supabase is connected and
 * filled, and the "Import" button in /admin copies it into the database.
 * After that, edit content in /admin, not here.
 */

const list = <T extends object>(prefix: string, rows: T[]) =>
  rows.map((row, i) => ({ id: `${prefix}-${i}`, position: i, ...row }));

const skills = (category: "languages" | "tools", rows: [string, string][]) =>
  rows.map(([name, file]) => ({
    name,
    category,
    icon: `/media/skills/${file}`,
  }));

export const seed: Content = {
  settings: {
    id: 1,
    description:
      "Kiefer Ebanks is a Computer Science student at Boston University from the Cayman Islands, building full-stack apps and making short films and photographs.",
    contact_text:
      "Please feel free to reach out to me over email or LinkedIn, and check out my GitHub!",
    email: "kieferebanks@gmail.com",
    linkedin: "https://www.linkedin.com/in/kiefer-ebanks",
    github: "https://github.com/Kiefer-Ebanks",
    resume_pdf: "/media/resume/resume.pdf",
    resume_pages: ["/media/resume/page-1.webp"],
  },

  slides: list("slide", [
    {
      name: "About Me",
      heading: "Hi there! I'm Kiefer Ebanks and welcome to my website!",
      body: "I'm currently a Junior Computer Science major at Boston University. As an aspiring software engineer, I'm especially interested in full-stack engineering, mainframes, and distributed systems - though I have experience in IT as well. I'm also creative at heart, which is why I have a minor in Film & Television. In my free time, I'm working toward becoming fluent in Spanish and improving my drawing ability.",
      goals: [],
      image: "/media/hero/about-me.webp",
      image_alt: "Kiefer smiling at a restaurant table",
      image_focus: "50% 38%",
    },
    {
      name: "Fitness",
      heading: "Here's a photo of my friends and I running a half-marathon!",
      body: "I LOVE lifting weights and setting new PRs (I'm currently chasing the fated 225 Bench). This year I'm also doing boxing classes, which is a cool way to shake things up and learn a new skill. I'm also considering running a full marathon this year (but that still sounds a little crazy)!",
      goals: [],
      image: "/media/hero/fitness.webp",
      image_alt: "Kiefer and four friends in Santa hats and race bibs",
      image_focus: "48% 50%",
    },
    {
      name: "Home",
      heading: "I am lucky enough to call the Cayman Islands home!",
      body: "Cayman is where my family is, and where island life brings a pace and warmth that's hard to replicate anywhere else. I love the beach, going to my grandma's house on Sundays, and watching fireworks light up the entire coastline on New Year's Eve.",
      goals: [],
      image: "/media/hero/home.webp",
      image_alt: "A sandy beach and blue sea under a bright sky",
      image_focus: "50% 42%",
    },
    {
      name: "Film",
      heading:
        "I'm a big fan of watching, creating, reviewing, and talking about movies",
      body: "Film is where I get to lean fully into creativity. I love breaking down scenes, themes, and the little details that make films memorable. I also enjoy making short films and drafting up stories I hope to turn into real projects one day! Check out some of my work under the creative tab!",
      goals: [],
      image: "/media/hero/film.webp",
      image_alt: "Kiefer leaning in to look through a film camera on a tripod",
      image_focus: "50% 28%",
    },
    {
      name: "Future",
      heading: "Here are some of my goals for 2026:",
      body: "",
      goals: [
        "Read 3 new books (yes I know its a low number, lack of time :( )",
        "Bench 225 (current max 205)",
        "Write a short story",
        "Gain more experience in my field and keep learning",
      ],
      image: "/media/hero/future.webp",
      image_alt: "Kiefer with four friends, arms around each other",
      image_focus: "50% 50%",
    },
  ]),

  projects: list("project", [
    {
      slug: "filmboard",
      title: "FilmBoard",
      date: "April 2026",
      summary:
        "Plan stories and films in one place, from characters, drawings and images to storyboards and scripts.",
      description:
        "A web app with a Django backend and React frontend that allows users to sign in and plan and lay out any ideas they have for stories or films, from characters, drawings and images, to storyboards and scripts.",
      highlights: [
        "Constructed a full-stack film storyboarding web app with React, Django, and SQLite, enabling users to organize and manage film ideas through a detailed, clean and responsive interface.",
        "Designed secure authentication and data management systems, allowing users to create, edit, and save structured story element models, including ideas, characters, scenes, scripts, storyboards, images and drawings.",
        "Engineered RESTful backend APIs with Django to handle the relationships between models, ensuring efficient retrieval.",
      ],
      tech: ["Django", "SQLite", "React", "Excalidraw"],
      link: "https://filmboard-ashen.vercel.app/",
      image: "/media/projects/filmboard.webp",
      image_alt: "FilmBoard app showing a list of story ideas",
      image_focus: "50% 0%",
      featured: true,
    },
    {
      slug: "studybuddy",
      title: "StudyBUddy",
      date: "March - April 2026",
      summary:
        "A mobile app that helps BU students find study partners, tutors and study groups. Built as a group project.",
      description:
        "A mobile app for helping BU students find friends to study with, expert tutors to learn from, join study groups, or even offer up their own services as a tutor and make some money on the side! Built as a group project.",
      highlights: [
        "Developed a full-stack mobile app using React Native, Expo, ASP.NET (C#), and PostgreSQL to connect students with study partners, tutors, and group study sessions through an intuitive, centralized platform.",
        "Implemented the tutor discovery and booking system, designing logic for matching users with tutors and handling end-to-end booking requests, tutor ratings, and session coordination through Supabase and ASP.NET.",
        "Integrated Stripe for secure in-app payments, enabling users to offer and purchase tutoring services within the platform.",
        "Engineered backend services with ASP.NET and Supabase, whilst other teammates integrated Firebase for authentication, Stream for real-time messaging, and Google Maps to help users discover nearby study groups and tutors.",
      ],
      tech: [
        "PostgreSQL",
        "ASP.NET C#",
        "React Native",
        "Stripe",
        "Supabase",
        "Expo",
        "Firebase",
        "Stream",
        "Google Maps",
      ],
      link: "https://youtu.be/YdiD2fnP6Kk",
      image: "/media/projects/studybuddy.webp",
      image_alt: "StudyBUddy app welcome screen",
      image_focus: "50% 0%",
      featured: true,
    },
    {
      slug: "mini-instagram",
      title: "Mini Instagram",
      date: "March - April 2026",
      summary:
        "An Instagram-like app for web and mobile, with profiles, posts, likes, comments, follows and a feed.",
      description:
        "An Instagram-like app for both web and React Native mobile that allows users to sign in to their profile and upload posts. Users are able to interact by leaving likes, comments, and follows on other accounts and are also shown a feed on the web app of posts from accounts they follow as well.",
      highlights: [
        "Developed a full-stack Instagram-like application using Django, React Native, Expo, HTML, and CSS, enabling users to create accounts, upload posts, and manage their profiles across web and mobile platforms.",
        "Designed and implemented RESTful backend services with Django to handle user authentication, post management, and social interactions including likes, comments, and follows.",
        "Built a personalized feed system displaying posts from followed users, enhancing engagement and content discovery.",
      ],
      tech: ["Django", "React Native", "Expo", "HTML", "CSS"],
      link: "https://cs-webapps.bu.edu/kebanks/mini_insta/",
      image: "/media/projects/mini-instagram.webp",
      image_alt: "Mini Instagram web app showing a profile page",
      image_focus: "8% 0%",
      featured: false,
    },
    {
      slug: "mclaren-dashboard",
      title: "McLaren Dashboard",
      date: "April 2026",
      summary:
        "McLaren's 2025 F1 race results in a searchable table and chart, cached from the Jolpica API.",
      description:
        "A dashboard for McLaren's F1 racing performance during 2025. Uses a MongoDB database to cache McLaren's performance data from the Jolpica API, and the results are displayed in a table and chart in the frontend.",
      highlights: [],
      tech: ["MongoDB", "Express.js", "Node.js", "React", "Jolpica"],
      link: "https://mclarendashboard.vercel.app/",
      image: "/media/projects/mclaren-dashboard.webp",
      image_alt: "McLaren Dashboard showing 2025 season race results",
      image_focus: "22% 0%",
      featured: true,
    },
    {
      slug: "formfixer",
      title: "FormFixer",
      date: "Jan 2026 - Present",
      summary:
        "Real-time workout analysis that watches your form during gym exercises and tells you how to correct it.",
      description:
        "Built a real-time workout analysis system that monitors a user's movements during gym exercises and evaluates form accuracy as the workout is performed. The application provides immediate feedback to help users correct technique and reduce injury risk.",
      highlights: [],
      tech: ["C++", "Go", "OpenCV"],
      link: "",
      image: "",
      image_alt: "",
      image_focus: "50% 0%",
      featured: false,
    },
    {
      slug: "tps-website",
      title: "TPS Website React Conversion",
      date: "Dec 2025 - Jan 2026",
      summary:
        "A static business site rebuilt in React, with interactive 3D components and built-in email.",
      description:
        "Redesigned the Truss Plant Structures business website in React, transforming it from a static, template-based layout into a modern, interactive experience. This improved user experience and client engagement through clearer content structure, intuitive navigation, and engaging visual elements. The new site includes interactive 3D components and integrated email functionality for quicker communication.",
      highlights: [],
      tech: ["React", "WordPress", "Google Maps"],
      link: "https://trussplant.ky/",
      image: "/media/projects/truss-plant-structures.webp",
      image_alt: "Truss Plant Structures website home page",
      image_focus: "50% 0%",
      featured: true,
    },
    {
      slug: "this-website",
      title: "This Website",
      date: "Jan 2026",
      summary:
        "My portfolio, with an admin page where I update everything without touching the code.",
      description:
        "A personal portfolio showcasing my projects, skills, and interests. First built with Vue as a space to explore my work and the ideas I enjoy building, then rebuilt with Next.js and Supabase so I can update everything from my own admin page.",
      highlights: [],
      tech: ["Next.js", "React", "TypeScript", "Supabase", "Netlify", "Vue"],
      link: "",
      image: "/media/projects/this-website.webp",
      image_alt: "The home page of Kiefer Ebanks's website",
      image_focus: "0% 0%",
      featured: false,
    },
    {
      slug: "phishschool",
      title: "PhishSchool (BostonHacks 2025)",
      date: "Oct 2025",
      summary:
        "A phishing detector and training platform with AI analysis, guided lessons and simulated attacks.",
      description:
        "Developed a full-stack phishing detection and cybersecurity training platform that helps users identify and defend against real-world phishing attacks. The app analyzes suspicious messages and emails using AI-powered detection, and provides interactive training tools for learning. Users can practice through guided lessons, simulated phishing campaigns, and automated feedback.",
      highlights: [],
      tech: [
        "Python",
        "React",
        "FastAPI",
        "Supabase",
        "Gemini API",
        "Twilio API",
        "Node.js",
        "Vite",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Vercel",
      ],
      link: "https://phish-school.vercel.app/",
      image: "/media/projects/phishschool.webp",
      image_alt: "PhishSchool home page",
      image_focus: "50% 0%",
      featured: false,
    },
    {
      slug: "movie-search",
      title: "Movie Search Web App",
      date: "Aug 2025",
      summary:
        "Search films in real time and explore trending titles, with fuzzy search and live movie data.",
      description:
        "Built a dynamic movie discovery platform that allows users to search for films in real time, explore trending titles, and enjoy a smooth, responsive browsing experience. The application fetches live movie data, tracks user search history for improved usability, and optimizes usability through fuzzy and debounced search handling. The platform delivers a fast, mobile-friendly experience across devices.",
      highlights: [],
      tech: [
        "React",
        "Tailwind CSS",
        "Docker",
        "Node.js",
        "Vite",
        "Next.js",
        "TypeScript",
        "Vercel",
        "NoSQL",
      ],
      link: "https://project-website-final.vercel.app/",
      image: "/media/projects/movie-search.webp",
      image_alt: "Movie search app home page",
      image_focus: "50% 0%",
      featured: false,
    },
  ]),

  skills: list("skill", [
    ...skills("languages", [
      ["Python", "python.svg"],
      ["JavaScript", "javascript.svg"],
      ["TypeScript", "typescript.svg"],
      ["C#", "csharp.svg"],
      ["SQL", "sql.svg"],
      ["C++", "cpp.svg"],
      ["Go", "go.svg"],
      ["C", "c.svg"],
      ["Java", "java.svg"],
      ["React", "react.svg"],
      ["React Native", "reactnative.svg"],
      ["Vue", "vue.svg"],
      ["Next.js", "nextjs.svg"],
      ["Node.js", "nodejs.svg"],
      ["ASP.NET", "aspnet.svg"],
      ["Django", "django.svg"],
      ["Tailwind CSS", "tailwindcss.svg"],
      ["HTML", "html.svg"],
      ["CSS", "css.svg"],
      ["Git", "git.svg"],
      ["NoSQL", "nosql.webp"],
    ]),
    ...skills("tools", [
      ["FastAPI", "fastapi.svg"],
      ["Linux", "linux.svg"],
      ["Supabase", "supabase.svg"],
      ["PostgreSQL", "postgresql.svg"],
      ["MongoDB", "mongodb.svg"],
      ["Expo", "expo.svg"],
      ["Stripe", "stripe.svg"],
      ["Vercel", "vercel.svg"],
      ["Netlify", "netlify.svg"],
      ["Docker", "docker.svg"],
      ["GitHub", "github.svg"],
      ["Vite", "vite.svg"],
      ["WordPress", "wordpress.svg"],
      ["Cursor", "cursor.svg"],
      ["Appwrite", "appwrite.svg"],
      ["Visual Studio", "visual-studio.svg"],
      ["LaTeX", "latex.svg"],
      ["Jupyter", "jupyter.svg"],
      ["Spyder", "spyder.svg"],
      ["WebStorm", "webstorm.svg"],
    ]),
  ]),

  jobs: list("job", [
    {
      title: "Course Assistant",
      company: "Boston University",
      location: "Boston, MA",
      date: "Sep 2025 - Present",
      bullets: [
        "Lead 370+ students to master Python, Go, and Distributed Systems for CS111 and CS351 through labs and office hours.",
        "Adapt teaching styles to maximize student engagement and encourage problem solving and collaboration.",
      ],
    },
    {
      title: "Returning IT ServiceDesk Intern",
      company: "Liberty Caribbean ICT",
      location: "Cayman Islands",
      date: "May - Aug 2025",
      bullets: [
        "Migrated company information to a new credential management system, reducing costs by $200/mo.",
        "Implemented AI workflow automation with a Linux Virtual Machine and n8n, utilizing scripts and APIs to streamline ticket handling and save 30 seconds per ticket.",
        "Managed antivirus scans and cloud data backups to maintain system security and client data integrity.",
        "Awarded $3000 scholarship for outstanding performance and exceptional customer feedback.",
      ],
    },
    {
      title: "IT ServiceDesk Intern",
      company: "Liberty Caribbean ICT",
      location: "Cayman Islands",
      date: "Jun - Aug 2024",
      bullets: [
        "Resolved networking, software, Azure, Microsoft 365 and printer issues to keep IT operations running smoothly.",
        "Strengthened client relationships by consistently providing prompt solutions, resulting in positive client feedback.",
      ],
    },
    {
      title: "Computer Repair Technician",
      company: "Simply Computers",
      location: "Cayman Islands",
      date: "Jun - Aug 2019",
      bullets: [
        "Assembled and repaired 15+ computers, laptops, and servers by diagnosing hardware and software issues and applying targeted repair solutions to restore full system functionality.",
        "Advised clients on tailored technology upgrades, generating $500+ in revenue and enhancing customer satisfaction.",
      ],
    },
  ]),

  films: list("film", [
    {
      title: "Out of Reach",
      link: "https://youtu.be/xIDLjdJncNE",
      image: "/media/films/out-of-reach.webp",
      image_alt: "A man stirring a pot at a kitchen stove",
    },
    {
      title: "Berrick's Cure",
      link: "https://youtu.be/7hEUpT72v-Q",
      image: "/media/films/berricks-cure.webp",
      image_alt: "Two people peering around opposite sides of a tree at dusk",
    },
    {
      title: "Don't Skip Class",
      link: "https://youtu.be/h5e5o-IDkX0",
      image: "/media/films/dont-skip-class.webp",
      image_alt: "A student facing a hooded figure in a classroom doorway",
    },
    {
      title: "Madison's Half-Marathon Journey",
      link: "https://youtu.be/dG6M8AEzxeU",
      image: "/media/films/madisons-half-marathon.webp",
      image_alt: "A person in glasses sitting on a bed holding a phone",
    },
  ]),

  photos: list("photo", [
    {
      title: "Contrasting Leaves",
      image: "/media/photos/contrasting-leaves.webp",
      image_alt: "Three red star-shaped leaves against dark green foliage",
    },
    {
      title: "Hexagon",
      image: "/media/photos/hexagon.webp",
      image_alt: "Black and white hexagonal fountain at night",
    },
    {
      title: "Car",
      image: "/media/photos/car.webp",
      image_alt: "Light trails from traffic behind a fire hydrant at night",
    },
    {
      title: "Wet Leaves",
      image: "/media/photos/wet-leaves.webp",
      image_alt: "Pale leaves scattered on dark pavement",
    },
    {
      title: "Warm Temperature",
      image: "/media/photos/warm-temperature.webp",
      image_alt: "Deep red and yellow chrysanthemums",
    },
    {
      title: "Red and Green",
      image: "/media/photos/red-and-green.webp",
      image_alt: "Red leaves on a branch among green foliage",
    },
    {
      title: "Light Modeling",
      image: "/media/photos/light-modeling.webp",
      image_alt: "A single street lamp above a tree in the dark",
    },
    {
      title: "Table",
      image: "/media/photos/table.webp",
      image_alt: "Slatted outdoor table casting hard striped shadows",
    },
    {
      title: "Cropped Subject",
      image: "/media/photos/cropped-subject.webp",
      image_alt: "A toy truck half hidden behind a mound of dirt",
    },
  ]),
};
