import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import cv from "../../assets/Nardjes Anane.pdf";

const Hero = () => {
  return (
    <section id="hero"className="relative min-h-screen flex items-center overflow-hidden pt-28">

      {/* Background Glow */}

      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, var(--glow1), transparent 35%),
            radial-gradient(circle at 80% 70%, var(--glow2), transparent 35%)
          `,
        }}
      />

      <div className="max-w-7xl mx-auto w-full px-8 grid lg:grid-cols-2 gap-20 items-center">

        {/* ================= LEFT ================= */}

        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="uppercase tracking-[0.5em] text-sm text-[var(--text-muted)] mb-6">
            AI ENGINEER
          </p>

          <h1 className="text-6xl lg:text-7xl font-black leading-tight text-[var(--text)]">
            Nardjes
          </h1>

          <h2 className="mt-5 text-4xl lg:text-5xl font-bold leading-tight text-[var(--text)]">
            Building Intelligent
            <br />
            Software with{" "}
            <span
              style={{
                background:
                  "linear-gradient(90deg,var(--primary),var(--secondary))",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              AI
            </span>
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-9 text-[var(--text-muted)]">
            AI Engineer passionate about creating intelligent applications
            powered by Machine Learning and modern web technologies.
          </p>
          <p className="mt-8 max-w-xl text-lg leading-9 text-[var(--text-muted)]"> 
            I transform ideas into scalable and impactful digital products.
          </p>
<br />
          <div className="mt-20 flex flex-wrap gap-5">
<a href="#projects">
            <button
              className="
                rounded-full
                px-9
                py-4

                bg-[var(--text)]
                text-[var(--bg)]

                font-semibold

                transition-all
                duration-300

                hover:scale-105
                hover:shadow-xl
              "
            >
              Explore Projects
            </button>
            </a>

            <a
  href={cv}
  download="Nardjes_Anane_CV.pdf"
  className="
    flex
    items-center
    gap-3

    rounded-full

    px-8
    py-4

    bg-[var(--card)]
    border
    border-[var(--border)]

    text-[var(--text)]
    font-medium

    transition-all
    duration-300

    hover:border-[var(--primary)]
    hover:bg-[var(--surface)]
    hover:-translate-y-1
    hover:shadow-xl
  "
>
  <FaDownload />
  Download CV
</a>

          </div>

        </motion.div>

        {/* ================= RIGHT ================= */}

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          className="flex justify-center"
        >

          <div
            className="
              w-full
              max-w-lg

              rounded-3xl

              bg-[var(--card)]

              border
              border-[var(--border)]

              shadow-[var(--shadow)]

              overflow-hidden
            "
          >

            {/* Terminal Header */}

            <div
              className="
                flex
                items-center

                gap-2

                px-6
                py-4

                border-b
                border-[var(--border)]
              "
            >

              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />

              <span className="ml-4 text-sm font-mono text-[var(--text-muted)]">
                ai-terminal
              </span>

            </div>

            {/* Terminal Body */}

            <div className="p-8 font-mono space-y-5">

              <p className="text-green-500">
                &gt; whoami
              </p>

              <p className="text-[var(--text)] text-lg">
                ANANE Nardjes
              </p>

              <p className="text-[var(--text-muted)]">
                AI Engineer • Full-Stack Developer
              </p>

              <div
                className="
                  border-t
                  border-[var(--border)]

                  pt-5
                  space-y-3
                "
              >

                <p>✔ React</p>
                <p>✔ Angular</p>
                <p>✔ TypeScript</p>
                <p>✔ Python</p>
                <p>✔ Machine Learning</p>
                <p>✔ FastAPI</p>
                <p>✔ PostgreSQL</p>

              </div>

              <div
                className="
                  border-t
                  border-[var(--border)]

                  pt-5
                "
              >

                <p className="text-green-500">
                  Status: Available for opportunities ●
                </p>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default Hero;