import { Skill } from "@/types";

export const skillsData: Skill[] = [
  // Languages
  { name: "JavaScript", iconName: "Code", category: "Languages" },
  { name: "C++", iconName: "Binary", category: "Languages" },
  { name: "Python", iconName: "Terminal", category: "Languages" },
  { name: "SQL", iconName: "Database", category: "Languages" },

  // Frontend
  { name: "React.js", iconName: "Layers", category: "Frontend" },
  { name: "Next.js", iconName: "Globe", category: "Frontend" },
  { name: "Tailwind CSS", iconName: "Palette", category: "Frontend" },
  { name: "CSS3 / HTML5", iconName: "FileCode", category: "Frontend" },


  // Backend
  { name: "Node.js", iconName: "Server", category: "Backend" },
  { name: "Express.js", iconName: "Cpu", category: "Backend" },
  { name: "RESTful APIs", iconName: "Link2", category: "Backend" },


  // Database
  { name: "MongoDB", iconName: "Database", category: "Database" },


  // Tools
  { name: "Git", iconName: "GitBranch", category: "Tools" },
  { name: "GitHub", iconName: "Github", category: "Tools" },



  // Concepts
  { name: "Data Structures", iconName: "Network", category: "Concepts" },
  { name: "Algorithms", iconName: "Binary", category: "Concepts" },
  { name: "OOP", iconName: "Box", category: "Concepts" }
];
