export const PERSONAL_INFO = {
    name: "Satyam Katiyar",
    title: "Full Stack Developer",
    email: "anshkatiyar019@gmail.com",
    location: "Lakhimpur Kheri, UP, India",
    bio: "Full-stack developer specializing in modern web technologies. Currently focused on creating accessible, human-centered applications.",
    about: "Passionate Full Stack Developer fresh out of university with expertise in modern web technologies. I specialize in building responsive applications using React, Node.js, and MongoDB, with a strong foundation in computer science principles and problem-solving.",
    resumeLink: "https://drive.google.com/file/d/1h2ZHfvwHWLtbP1VnV6EcAoaa1DccvcJQ/view?usp=drivesdk"
};

export const HERO_CONTENT = {
    greeting: "Hi, my name is",
    name: PERSONAL_INFO.name,
    role: "I build digital experiences.",
    description: PERSONAL_INFO.bio,
    buttons: [
        { text: "Contact Me", href: "#contact", primary: true },
        { text: "View Work", href: "#projects", primary: false },
        { text: "Resume", href: PERSONAL_INFO.resumeLink, primary: false, isExternal: true }
    ]
};

export const ABOUT_CONTENT = {
    title: "About Me",
    description: PERSONAL_INFO.about,
    education: [
        {
            degree: "B.Tech in Computer Science and Engineering",
            school: "Shri Ram Murti Smarak College of Engineering and Technology, Bareilly",
            year: "Sep. 2022 - May 2026"
        }
    ],
    notableProjects: [
        "Aurora Workspace (SaaS Platform)",
        "Jobly (Job Portal)",
        "Modern Portfolio V2"
    ]
};

export const SKILLS_DATA = [
    { name: 'HTML', level: 90, color: 'from-orange-500 to-orange-400' },
    { name: 'CSS', level: 85, color: 'from-blue-500 to-blue-400' },
    { name: 'JavaScript', level: 80, color: 'from-yellow-400 to-yellow-300' },
    { name: 'React', level: 75, color: 'from-cyan-500 to-cyan-400' },
    { name: 'Node.js', level: 70, color: 'from-green-600 to-green-500' },
    { name: 'Express', level: 70, color: 'from-gray-600 to-gray-500' },
    { name: 'MongoDB', level: 65, color: 'from-emerald-500 to-emerald-400' },
    { name: 'MySQL', level: 70, color: 'from-blue-500 to-blue-400' },
    { name: 'Git', level: 75, color: 'from-orange-600 to-orange-500' },
    { name: 'GitHub', level: 75, color: 'from-neutral-700 to-neutral-600' },
    { name: 'VS Code', level: 85, color: 'from-blue-600 to-blue-500' },
    { name: 'Python', level: 60, color: 'from-blue-600 to-blue-500' },
    { name: 'Go', level: 60, color: 'from-cyan-500 to-blue-500' },
    { name: 'LangChain', level: 75, color: 'from-green-500 to-green-400' },
    { name: 'LangGraph', level: 70, color: 'from-teal-500 to-teal-400' },
    { name: 'RAG', level: 75, color: 'from-purple-500 to-purple-400' },
    { name: 'Guardrails', level: 65, color: 'from-red-500 to-red-400' },
    { name: 'LLM Evaluation', level: 70, color: 'from-yellow-500 to-yellow-400' }
];

export const PROJECTS_DATA = [
    {
        title: "Aurora Workspace",
        description: "A comprehensive project management and collaboration suite designed for remote teams.",
        features: [
            "Real-time Video Conferencing & Screen Sharing",
            "Instant Team Chat & File Sharing",
            "Interactive Kanban Board for Task Management",
            "Secure Document Storage System",
            "Built-in Team Password Manager",
            "Role-based Team Administration"
        ],
        tags: ["React", "Node.js", "MongoDB", "Socket.io"],
        github: "https://github.com/Satyam-xD/Digital_Workspace",
        liveUrl: "https://aurora-digital-work-space.vercel.app/"
    },
    {
        title: "Jobly",
        description: "A modern job hunting platform connecting job seekers with opportunities.",
        features: [
            "Secure Authentication & User Management",
            "Job Search & Advanced Filtering",
            "Employer Dashboard for Job Posting",
            "Application Tracking System",
            "Responsive Design with Tailwind",
            "Profile Management for Seekers"
        ],
        tags: ["React", "Node.js", "Express", "MongoDB", "Redux"],
        github: "https://github.com/Satyam-xD/Jobly"
    },
    {
        title: "Personal Portfolio",
        description: "A high-performance, interactive personal website showcasing projects and skills.",
        features: [
            "Modern Responsive Design",
            "Dark/Light Theme Support",
            "Smooth Framer Motion Animations",
            "Performance Optimized",
            "SEO & Accessibility Oriented",
            "Interactive Project Showcase"
        ],
        tags: ["React", "Framer Motion", "Tailwind CSS"],
        github: "https://github.com/Satyam-xD/Portfolio",
        liveUrl: "https://satyam-xd.vercel.app/"
    }
];

export const CONTACT_INFO = [
    {
        title: "Email",
        value: PERSONAL_INFO.email,
        icon: "FiMail"
    },
    {
        title: "Location",
        value: PERSONAL_INFO.location,
        icon: "FiMapPin"
    }
];

export const SOCIAL_LINKS = [
    {
        platform: "Github",
        url: "https://github.com/Satyam-xD",
        icon: "FaGithub"
    },
    {
        platform: "LinkedIn",
        url: "https://www.linkedin.com/in/satyam-katiyar-139478327",
        icon: "FaLinkedin"
    }
];

export const EXPERIENCE_DATA = [
    {
        role: "Artificial Intelligence Intern",
        company: "Edunet Foundation in collaboration with Microsoft",
        duration: "Apr. 2024",
        description: [
            "Gained hands-on experience with supervised and unsupervised machine learning algorithms using Python.",
            "Built mini-projects utilizing scikit-learn, NumPy, and Pandas to preprocess data and train models."
        ],
        skills: ["Python", "Machine Learning", "scikit-learn", "NumPy", "Pandas"]
    },
    {
        role: "Full Stack Development Intern",
        company: "Techvision Technologies",
        duration: "Sep. 2023",
        description: [
            "Contributed to the development of the Jobly job-portal project using the MERN stack.",
            "Built responsive React frontend pages and integrated robust backend REST APIs using Node.js, Express, and MongoDB.",
            "Implemented secure authentication protocols, employer job posting workflows, and interactive applicant dashboards."
        ],
        skills: ["React", "Node.js", "Express", "MongoDB", "Redux", "Tailwind CSS", "REST APIs"]
    }
];

export const NAV_LINKS = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
];
