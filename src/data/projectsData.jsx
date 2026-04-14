export const projects = [
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    subtitle: "A responsive personal portfolio built with React and Vite",
    description:
      "A polished portfolio website showcasing my frontend projects, technical skills, and growing ability to build responsive React applications.",
    overview:
      "This portfolio was built to present my work in a professional way while strengthening my React skills through reusable components, routing, responsive layouts, and deployment.",
    problem:
      "I needed a portfolio that went beyond a basic static site and actually demonstrated frontend development skills in a practical, recruiter-facing format.",
    goal:
      "Create a clean, modern portfolio that highlights my projects, improves my presentation as a frontend developer, and gives me a strong foundation for future case studies and business-focused work.",
    tech: ["React", "JavaScript", "CSS", "Vite", "React Router", "Vercel"],
    features: [
      "Responsive multi-section layout",
      "Projects page with reusable ProjectCard components",
      "Dynamic ProjectDetails pages using React Router",
      "Contact form for direct outreach",
      "Deployed live using Vercel"
    ],
    challenges: [
      "Resolved routing issues with dynamic project pages",
      "Fixed type mismatches between route params and project data",
      "Improved component structure to make the portfolio easier to maintain"
    ],
    learnings: [
      "How to structure a React portfolio more professionally",
      "How dynamic routing connects URL parameters to rendered content",
      "How UI polish and layout consistency affect user experience"
    ],
    nextSteps: [
      "Turn project pages into stronger case studies",
      "Improve hero section and project presentation",
      "Add more polished UI/UX details such as spacing, hierarchy, and animations"
    ],
    image: "/images/portfolio.png",
    github: "https://github.com/aanglinwebdev/anthony-anglin-portfolio",
    live: "https://anthony-anglin-portfolio.vercel.app"
  },
  {
    id: "task-manager-app",
    title: "Task Manager App",
    subtitle: "A simple task management application built with React",
    description:
      "A task manager app focused on core frontend skills like state management, controlled inputs, and rendering dynamic lists.",
    overview:
      "This project was built to practice core React concepts in a practical way by creating a simple interface for managing tasks.",
    problem:
      "I wanted a project that would help me strengthen the fundamentals of React by working with user input, state updates, and UI rendering.",
    goal:
      "Build a simple but functional app that demonstrates my understanding of React fundamentals and clean component-based development.",
    tech: ["React", "JavaScript", "CSS"],
    features: [
      "Add and manage tasks through a simple interface",
      "Controlled form inputs",
      "Dynamic rendering of task items",
      "Component-based structure"
    ],
    challenges: [
      "Managing state updates correctly when adding or changing tasks",
      "Keeping the UI simple while still making the app feel usable"
    ],
    learnings: [
      "Improved my understanding of state and controlled forms",
      "Learned how small apps still benefit from clean component structure",
      "Built more confidence working with interactive React UIs"
    ],
    nextSteps: [
      "Add task completion states",
      "Add local storage persistence",
      "Improve styling and user experience"
    ],
    image: "/images/tasks.png",
    github: "https://github.com/yourgithub/tasks",
    live: "#"
  }
];

