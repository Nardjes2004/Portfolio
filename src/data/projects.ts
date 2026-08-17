import chatbot from "../assets/projects/chatbot3.png";
import management from "../assets/projects/management.png";
import ecommerce from "../assets/projects/ecommerce.jpeg";
import events from "../assets/projects/events.jpeg";

export const projects = [
  {
    id: 1,
    title: "Djaweb AI Chatbot",
    category: "AI • React Native",
    image: chatbot,
    description:
      "An AI-powered chatbot that assists Algerian citizens with administrative procedures using Machine Learning and Natural Language Processing.",
    technologies: [
      "React Native",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Machine Learning",
    ],
    github: "https://github.com/Nardjes2004/Master2_chatbot",
    demo: "https://master2-chatbot.vercel.app/",
    featured: true,
  },

  {
    id: 2,
    title: "Project Management System",
    category: "Web Application",
    image: management,
    description:
      "A web-based platform for managing projects, tasks, teams, and resources with dashboards and real-time project tracking.",
    technologies: [
      "Angular",
      "PrimeNG",
      "NodeJS",
      "PhpMyAdmin",
      "MySQL",
    ],
    github: "https://github.com/Nardjes2004/PFE",
    demo: "https://pfe-pi-dun.vercel.app/login",
    featured: false,
  },
  {
    id: 3,
    title: "E-Commerce Website",
    category: "Full Stack",
    image: ecommerce,
    description:
      "Responsive online store with authentication, cart and product management.",
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Express",
    ],
    github: "https://github.com/Nardjes2004/Ecommerce",
    demo: "https://ecommerce-chi-lyart.vercel.app/",
    featured: false,
  },

  {
    id: 4,
    title: "Event Management System",
    category: "Web Application",
    image: events,
    description:
       "A web application for organizing events, managing participants, schedules, and event planning through an intuitive interface.",  
    technologies: [
      "Angular",
      "PrimeNG",
      "Java",
      "Eclipse",
      "MySQL",
    ],
    github: "https://github.com/Nardjes2004/Anane_Nardjes_Pjt_Frontend_IW",
    demo: "https://anane-nardjes-pjt-frontend-iw.vercel.app/",
    featured: false,
  },
];