import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

type Project = {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  technologies: string[];
  github: string;
  demo: string;
  featured: boolean;
};

type Props = {
  project: Project;
};

const ProjectCard = ({ project }: Props) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="
        group
        overflow-hidden
        rounded-3xl
        border
      "
      style={{
        borderColor: "var(--border)",
        background: "var(--surface)",
        boxShadow: "var(--shadow)",
      }}
    >
      {/* Browser Header */}

      <div
        className="flex items-center gap-2 px-5 py-4 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-green-500" />

        <span
          className="ml-4 text-sm"
          style={{ color: "var(--text-muted)" }}
        >
          {project.title}
        </span>
      </div>

      {/* Image */}

      <div className="h-80 bg-black flex items-center justify-center overflow-hidden">
  <img
    src={project.image}
    alt={project.title}
    className="
      max-w-full
      max-h-full
      object-contain
      transition-transform
      duration-700
      group-hover:scale-105
    "
  />
</div>

      {/* Content */}

      <div className="p-7">

        <p
          className="text-sm font-semibold uppercase tracking-widest"
          style={{ color: "var(--primary)" }}
        >
          {project.category}
        </p>

        <h3
          className="text-3xl font-bold mt-3"
          style={{ color: "var(--text)" }}
        >
          {project.title}
        </h3>

        <p
          className="mt-4 leading-8"
          style={{ color: "var(--text-muted)" }}
        >
          {project.description}
        </p>
         <br/>
        {/* Technologies */}

        <div className="flex flex-wrap gap-3 mt-7">

          {project.technologies.map((tech) => (

            <span
              key={tech}
              className="
                px-4
                py-2
                rounded-full
                text-sm
                font-medium
              "
              style={{
                background: "rgba(124,58,237,.12)",
                color: "var(--primary)",
              }}
            >
              {tech}
            </span>

          ))}

        </div>
        <br/>

        {/* Buttons */}

        <div className="flex gap-4 mt-8">

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex-1
              flex
              items-center
              justify-center
              gap-2

              rounded-xl

              py-3

              font-semibold

              transition-all
              duration-300
            "
            style={{
              background: "var(--card)",
              color: "var(--text)",
              border: "1px solid var(--border)",
            }}
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href={project.demo || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex-1
              flex
              items-center
              justify-center
              gap-2

              rounded-xl

              py-3

              font-semibold

              transition-all
              duration-300
            "
            style={{
              background:
                "linear-gradient(to right,var(--primary),var(--secondary))",
              color: "white",
            }}
          >
            <FaExternalLinkAlt />

            {project.demo ? "Live Demo" : "Coming Soon"}

          </a>

        </div>

      </div>

    </motion.div>
  );
};

export default ProjectCard;