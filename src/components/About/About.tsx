import { motion } from "framer-motion";
import {
  FaBrain,
  FaCode,
  FaLaptopCode,
  FaGraduationCap,
  FaRocket,
  FaBriefcase,
} from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen py-28 px-8 "
      
    >
      <div className="max-w-7xl mx-auto">

        {/* ================= TITLE ================= */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="text-center mb-24"
        >

          <p
            className="uppercase tracking-[0.7em] text-xl font-bold"
            style={{ color: "var(--primary)" }}
          >
            ABOUT ME
          </p>
<br /><br />
          <div
            className="w-24 h-1 rounded-full mx-auto mt-5"
            style={{
              background:
                "linear-gradient(to right,var(--primary),var(--secondary))",
            }}
          />

        </motion.div>

        {/* ================= CONTENT ================= */}

        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
          >

            <p
              className="text-lg leading-10"
              style={{ color: "var(--text-muted)" }}
            >
                <br />
              I recently graduated with a Master's degree in Artificial
              Intelligence and enjoy creating modern software powered by AI.

              <br /><br />

              My passion is building applications that combine Machine
              Learning, clean UI design and scalable backend architectures.

              <br /><br />

              I'm continuously learning new technologies while focusing on
              developing solutions that solve real-world problems.
            </p>

            {/* Signature */}
<br /><br />
            <div className="mt-12 flex items-center gap-6">

              <h3
                className="text-5xl italic font-light"
                style={{
                  color: "var(--primary)",
                  fontFamily: "cursive",
                }}
              >
                Nardjes
              </h3>

              <div
                className="px-6 py-3 rounded-full border font-semibold"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--primary)",
                  background: "var(--surface)",
                }}
              >
                ✨ AI ENGINEER
              </div>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
            className="grid grid-cols-2 gap-6"
          >

            {/* Card */}

            {[
              {
                icon: <FaGraduationCap size={34} />,
                title: "Master's Degree",
                text: "Artificial Intelligence",
              },
              {
                icon: <FaBrain size={34} />,
                title: "AI Engineer",
                text: "Machine Learning & NLP",
              },
              {
                icon: <FaLaptopCode size={34} />,
                title: "Full Stack",
                text: "React • Angular • Node.js",
              },
              {
                icon: <FaCode size={34} />,
                title: "Clean Code",
                text: "Scalable & Modern Apps",
              },
            ].map((card, index) => (

              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                transition={{ duration: .3 }}
                className="about-card"
              >

                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3,
                  }}
                  style={{ color: "var(--primary)" }}
                >
                  {card.icon}
                </motion.div>

                <h4>{card.title}</h4>

                <p>{card.text}</p>

              </motion.div>

            ))}

          </motion.div>
<br />
        </div>

        {/* ================= STATS ================= */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="mt-56 rounded-3xl border overflow-hidden"
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
          }}
        >

          <div className="grid md:grid-cols-4  ">

            {/* Projects */}

            <div className="p-10 flex flex-col items-center justify-center text-center transition-all duration-500 hover:-translate-y-2">

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="w-16 h-16 rounded-full flex items-center justify-center  mx-auto mb-6"
                style={{
                  background: "rgba(124,58,237,.12)",
                  color: "var(--primary)",
                }}
              >
                <FaBriefcase size={26}  />
              </motion.div>

              <div
                className="text-5xl font-black "
                style={{ color: "var(--primary)" }}
              >
                15+
              </div>

              <h3
                className="mt-3 text-xl font-semibold"
                style={{ color: "var(--text)" }}
              >
                Projects
              </h3>

              <p style={{ color: "var(--text-muted)" }}>
                Academic & Personal
              </p>

            </div>

            {/* Technologies */}

            <div
              className="p-10  flex flex-col items-center justify-center text-center border-x transition-all duration-500 hover:-translate-y-2"
              style={{ borderColor: "var(--border)" }}
            >

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{
                  background: "rgba(124,58,237,.12)",
                  color: "var(--primary)",
                }}
              >
                <FaCode size={26} />
              </motion.div>

              <div
                className="text-5xl font-black"
                style={{ color: "var(--primary)" }}
              >
                10+
              </div>

              <h3
                className="mt-3 text-xl font-semibold"
                style={{ color: "var(--text)" }}
              >
                Technologies
              </h3>

              <p style={{ color: "var(--text-muted)" }}>
                Frontend • Backend • AI
              </p>

            </div>

            {/* Learning */}

            <div
              className="p-10  flex flex-col justify-center text-center items-center border-r transition-all duration-500 hover:-translate-y-2"
              style={{ borderColor: "var(--border)" }}
            >

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{
                  background: "rgba(124,58,237,.12)",
                  color: "var(--primary)",
                }}
              >
                <FaBrain size={26} />
              </motion.div>

              <div
                className="text-5xl font-black"
                style={{ color: "var(--primary)" }}
              >
                2+
              </div>

              <h3
                className="mt-3 text-xl font-semibold"
                style={{ color: "var(--text)" }}
              >
                Years Learning
              </h3>

              <p style={{ color: "var(--text-muted)" }}>
                AI • Web Development
              </p>

            </div>

            {/* Dedication */}

            <div className="p-10 flex flex-col items-center justify-center  text-center transition-all duration-500 hover:-translate-y-2">

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{
                  background: "rgba(124,58,237,.12)",
                  color: "var(--primary)",
                }}
              >
                <FaRocket size={26} />
              </motion.div>

              <div
                className="text-5xl font-black"
                style={{ color: "var(--primary)" }}
              >
                100%
              </div>

              <h3
                className="mt-3 text-xl font-semibold"
                style={{ color: "var(--text)" }}
              >
                Dedication
              </h3>

              <p style={{ color: "var(--text-muted)" }}>
                Passion for Innovation
              </p>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default About;