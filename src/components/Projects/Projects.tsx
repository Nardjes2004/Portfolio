import { motion } from "framer-motion";
import { projects } from "../../data/projects";
import ProjectCard from "./ProjectCard";

const featured = projects.find((p) => p.featured);
const others = projects.filter((p) => !p.featured);

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen py-28 px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Title */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-center mb-24"
        >

          <p
            className="uppercase tracking-[0.6em] text-xl font-bold"
            style={{ color: "var(--primary)" }}
          >
            PROJECTS
          </p>
<br/>
          <h2
            className="mt-6 text-5xl font-black"
            style={{ color: "var(--text)" }}
          >
            Some Things I've Built
          </h2>
          
<br/>
          <p
            className="mt-6   mx-auto text-lg leading-8"
            style={{ color: "var(--text-muted)" }}
          >
            A selection of projects showcasing my experience in
            Artificial Intelligence, Web Development and Full-Stack
            applications.
          </p>
          

        </motion.div>
<br/>
        {/* Featured Project */}

        {featured && (

          <motion.div
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="mb-20"
          >

            <ProjectCard project={featured} />

          </motion.div>

        )}
        <br/>

        {/* Other Projects */}

        <div className="grid md:grid-cols-2 gap-10">

          {others.map((project, index) => (

            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .8,
                delay: index * .15,
              }}
            >

              <ProjectCard project={project} />

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;