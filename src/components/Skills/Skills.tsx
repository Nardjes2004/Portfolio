import { motion } from "framer-motion";
import {
  FaReact,
  FaAngular,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaJava,
  FaPython,
  FaFigma,
} from "react-icons/fa";

import {
  SiTypescript,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiScikitlearn,
  SiPostman,
} from "react-icons/si";

import SkillCard from "./SkillCard";

const skills = [
  { name: "React", icon: <FaReact /> },
  { name: "React Native", icon: <FaReact /> },
  { name: "Angular", icon: <FaAngular /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "Tailwind", icon: <SiTailwindcss /> },

  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "Express", icon: <SiExpress /> },
  { name: "Java", icon: <FaJava /> },

  { name: "Python", icon: <FaPython /> },
  { name: "Scikit-Learn", icon: <SiScikitlearn /> },

  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "MySQL", icon: <SiMysql /> },

  { name: "Git", icon: <FaGitAlt /> },
  { name: "GitHub", icon: <FaGithub /> },
  { name: "Postman", icon: <SiPostman /> },
  { name: "Figma", icon: <FaFigma /> },
  { name: "SQL", icon: <FaDatabase /> },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen py-28 px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Title */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-center"
        >
          <p
            className="uppercase tracking-[0.7em] text-xl font-bold"
            style={{ color: "var(--primary)" }}
          >
            SKILLS
          </p>
<br/>
          <h2
            className="mt-6 text-5xl font-black"
            style={{ color: "var(--text)" }}
          >
            Technologies I Use
          </h2>
<br/>
          <p
            className="mt-6  mx-auto text-center text-lg leading-8"
            style={{ color: "var(--text-muted)" }}
          >
            A collection of technologies, frameworks and tools I use to build
            AI solutions and modern web applications.
          </p>
        </motion.div>

        {/* Grid */}
<br/>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-20">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .5,
                delay: index * 0.05,
              }}
            >
              <SkillCard
                icon={skill.icon}
                name={skill.name}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;