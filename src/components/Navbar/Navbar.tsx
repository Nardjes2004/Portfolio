import {
  FaGithub,
  FaLinkedin,
  FaMoon,
  FaSun,
} from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav
      className="
        fixed
        top-0
        left-0
        w-full
        z-50

        bg-[var(--navbar)]
        backdrop-blur-xl

        border-b
        border-[var(--border)]

        transition-all
        duration-300
      "
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        {/* ================= LOGO ================= */}

        <a
          href="#hero"
          className="
            text-2xl
            font-bold
            tracking-wide
            text-[var(--text)]
            transition
            hover:text-[var(--primary)]
          "
        >
          Anane NARDJES
        </a>

        {/* ================= NAVIGATION ================= */}

        <ul className="hidden md:flex items-center gap-10 font-medium text-[var(--text-muted)]">
          <li>
            <a
              href="#hero"
              className="
                transition-all
                duration-300
                hover:text-[var(--primary)]
              "
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="
                transition-all
                duration-300
                hover:text-[var(--primary)]
              "
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="
                transition-all
                duration-300
                hover:text-[var(--primary)]
              "
            >
              Projects
            </a>
          </li>
          

          <li>
            <a
              href="#skills"
              className="
                transition-all
                duration-300
                hover:text-[var(--primary)]
              "
            >
              Skills
            </a>
          </li>
          <li>
  <a
    href="#experience"
    className="cursor-pointer transition duration-300 hover:text-[var(--primary)]"
  >
    Experience
  </a>
</li>

          <li>
            <a
              href="#contact"
              className="
                transition-all
                duration-300
                hover:text-[var(--primary)]
              "
            >
              Contact
            </a>
          </li>

        </ul>

        {/* ================= RIGHT SIDE ================= */}

        <div className="flex items-center gap-5">

          {/* Theme Toggle */}

          <button
            onClick={toggleTheme}
            className="
              w-11
              h-11

              rounded-full

              flex
              items-center
              justify-center

              border
              border-[var(--border)]

              text-[var(--text)]

              transition-all
              duration-300

              hover:border-[var(--primary)]
              hover:text-[var(--primary)]
              hover:rotate-12
              hover:scale-110
            "
          >
            {theme === "dark" ? (
              <FaSun size={18} />
            ) : (
              <FaMoon size={18} />
            )}
          </button>

          {/* GitHub */}

          <a
            href="https://github.com/Nardjes2004"
            target="_blank"
            rel="noopener noreferrer"
            className="
              text-[var(--text)]
              transition-all
              duration-300
              hover:text-[var(--primary)]
              hover:scale-110
            "
          >
            <FaGithub size={26} />
          </a>

          {/* LinkedIn */}

          <a
            href="https://www.linkedin.com/in/nardjes-anane-a34b88359/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              text-[var(--text)]
              transition-all
              duration-300
              hover:text-[var(--primary)]
              hover:scale-110
            "
          >
            <FaLinkedin size={26} />
          </a>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;