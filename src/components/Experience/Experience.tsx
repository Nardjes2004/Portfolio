import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaRobot,
  FaTasks,
  FaShoppingCart,
  FaUniversity,
  FaCalendarAlt,
} from "react-icons/fa";


const timeline = [
  {
    year: "2026",
    icon: <FaGraduationCap />,
    title: "Master's Degree",
    subtitle: "Artificial Intelligence",
    description:
      "Graduated with a Master's degree in Artificial Intelligence from the University of Algiers 1.",
  },
  {
    year: "2026",
    icon: <FaRobot />,
    title: "Djaweb AI Chatbot",
    subtitle: "Graduation Project",
    description:
      "Developed an AI-powered chatbot that assists Algerian citizens with administrative procedures using Machine Learning.",
  },
  {
    year: "2025",
    icon: <FaCalendarAlt />,
    title: "Event Management System",
    subtitle: "Angular • PrimeNG • Java • MySQL",
    description:
      "Built a web-based event management platform for organizing events, managing participants, schedules and administrative operations.",
  },
  {
    year: "2024",
    icon: <FaShoppingCart />,
    title: "E-Commerce Website",
    subtitle: "React • Node.js • MongoDB",
    description:
      "Created a responsive e-commerce application with authentication, shopping cart and product management.",
  },
  {
    year: "2023",
    icon: <FaTasks />,
    title: "Project Management System",
    subtitle: "Angular • NodeJS • MySQL",
    description:
      "Built a web platform for managing projects, tasks, teams and project tracking dashboards.",
  },
  {
    year: "2023",
    icon: <FaUniversity />,
    title: "Bachelor's Degree",
    subtitle: "Information Systems & Software Engineering",
    description:
      "Graduated with a Bachelor's degree in Information Systems and Software Engineering from the University of Algiers 1.",
  }
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="min-h-screen py-28 px-8"
    >
      <div className="max-w-6xl mx-auto">

        {/* Title */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-center mb-20"
        >
          <p
            className="uppercase tracking-[0.7em] text-xl font-bold"
            style={{ color: "var(--primary)" }}
          >
            EXPERIENCE
          </p>
<br />
          <h2
            className="mt-6 text-5xl font-black"
            style={{ color: "var(--text)" }}
          >
            My Journey
          </h2>
<br />
          <p
            className="mt-8 mx-auto text-lg leading-9"
            style={{ color: "var(--text-muted)" }}
          >
            Academic achievements and projects that have shaped my journey as an
            AI Engineer and Full-Stack Developer.
          </p>
        </motion.div>

        {/* Timeline */}
<br />
        <div className="relative">

          {/* Vertical Line */}

          <div
            className="absolute left-8 top-0 bottom-0 w-0.5"
            style={{
              background:
                "linear-gradient(var(--primary), var(--secondary))",
            }}
          />

          {timeline.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .6,
                delay: index * .15,
              }}
              className="relative flex gap-8 pb-5"
            >

              {/* Circle */}

              <div
                className="
                  w-16
                  h-16
                  rounded-full
                  flex
                  items-center
                  justify-center
                  text-2xl
                  shrink-0
                "
                style={{
                  background: "var(--surface)",
                  border: "2px solid var(--primary)",
                  color: "var(--primary)",
                }}
              >
                {item.icon}
              </div>

              {/* Card */}

              <div
  className="
    group
    rounded-3xl
    p-8
    flex-1
    transition-all
    duration-500
    hover:-translate-y-2
    hover:border-[(--primary)]
  "
  style={{
    background: "var(--surface)",
    border: "1px solid var(--border)",
    boxShadow: "var(--shadow)",
  }}
>
                <span
                  className="font-bold"
                  style={{ color: "var(--primary)" }}
                >
                  {item.year}
                </span>

                <h3
                  className="text-2xl font-bold mt-3"
                  style={{ color: "var(--text)" }}
                >
                  {item.title}
                </h3>

                <h4
                  className="mt-2 text-lg"
                  style={{ color: "var(--text-muted)" }}
                >
                  {item.subtitle}
                </h4>

                <p
                  className="mt-5 leading-8"
                  style={{ color: "var(--text-muted)" }}
                >
                  {item.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
    
  );
};

export default Experience;