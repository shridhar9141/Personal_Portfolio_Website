import { Project } from "@/types";

export const projectsData: Project[] = [
  {
    id: "ai-smart-notice-board",
    title: "AI-Powered Smart Notice Board Management System",
    description:
      "An intelligent IoT-based digital notice board that enables administrators to publish notices remotely through a web dashboard with real-time updates and secure access.",
    longDescription:
      "The AI-Powered Smart Notice Board Management System is designed to replace traditional manual notice boards with an intelligent digital solution. Authorized users can publish notices remotely through a web dashboard, which are displayed instantly on an electronic notice board using ESP32. The system supports secure authentication, emergency notice prioritization, multilingual content, and real-time synchronization using cloud services. It aims to improve communication efficiency in educational institutions and organizations.",
    image: "/images/projects/smart-notice-board.jpg",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "Firebase",
      "ESP32",
      "REST APIs",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    github: "https://github.com/yourusername/ai-smart-notice-board",
    demo: "",
    features: [
      "Secure administrator login and authentication.",
      "Real-time notice publishing through a web dashboard.",
      "Emergency notice prioritization.",
      "Firebase cloud integration for instant synchronization.",
      "Responsive dashboard accessible from desktop and mobile devices.",
      "IoT integration using ESP32 for displaying digital notices."
    ],
    architecture:
      "React frontend communicates with a Node.js and Express backend through REST APIs. Firebase stores and synchronizes notices in real time, while ESP32 retrieves and displays the latest notices on the digital notice board."
  },

  {
    id: "task-management-app",
    title: "Task Management Application",
    description:
      "A full-stack task management application that helps users organize, track, and manage daily tasks efficiently.",
    longDescription:
      "The Task Management Application allows users to create, update, delete, and organize their daily tasks through a clean and responsive interface. It includes secure user authentication using JWT and supports CRUD operations with MongoDB. The project demonstrates full-stack development concepts including REST APIs, authentication, database management, and responsive web design.",
    image: "/images/projects/task-management.jpg",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    github: "https://github.com/yourusername/task-management-app",
    demo: "",
    features: [
      "User registration and login using JWT authentication.",
      "Create, update, delete, and manage tasks.",
      "Responsive dashboard for task organization.",
      "RESTful API integration.",
      "Secure authentication and protected routes.",
      "MongoDB database for storing user and task information."
    ],
    architecture:
      "The React frontend communicates with the Node.js and Express backend through REST APIs. JWT is used for authentication, and MongoDB stores user accounts and task data."
  },

  {
    id: "student-result-management-system",
    title: "Student Result Management System",
    description:
      "A Java-based application for managing student records, marks, and result generation using MySQL.",
    longDescription:
      "The Student Result Management System simplifies the process of maintaining student academic records. Administrators can manage student details, enter marks, generate results, and search records efficiently. The project demonstrates database connectivity, CRUD operations, and Java application development using MySQL.",
    image: "/images/projects/student-result.jpg",
    tech: [
      "Java",
      "MySQL",
      "JDBC"
    ],
    github: "https://github.com/yourusername/student-result-management-system",
    demo: "",
    features: [
      "Add, update, and delete student records.",
      "Manage subject-wise marks.",
      "Automatic result generation.",
      "Search and filter student records.",
      "MySQL database integration using JDBC.",
      "Simple and user-friendly interface."
    ],
    architecture:
      "The Java application interacts with a MySQL database using JDBC. Student information and marks are stored in the database, and the application processes and generates results based on stored records."
  }
];