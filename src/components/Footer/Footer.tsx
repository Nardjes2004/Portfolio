import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="border-t py-8 mt-20"
      style={{
        borderColor: "var(--border)",
        background: "var(--background)",
      }}
    >
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Copyright */}

        <p
          className="text-sm"
          style={{ color: "var(--text-muted)" }}
        >
          © {new Date().getFullYear()} All rights reserved.
        </p>

        {/* Social Icons */}

        <div className="flex items-center gap-6">

          <a
            href="mailto:nardjesanane@gmail.com"
            className="transition duration-300 hover:scale-110"
            style={{ color: "var(--text)" }}
          >
            <FaEnvelope size={22} />
          </a>

          <a
            href="https://github.com/Nardjes2004"
            target="_blank"
            rel="noopener noreferrer"
            className="transition duration-300 hover:scale-110"
            style={{ color: "var(--text)" }}
          >
            <FaGithub size={22} />
          </a>

          <a
            href="https://www.linkedin.com/in/nardjes-anane-a34b88359/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition duration-300 hover:scale-110"
            style={{ color: "var(--text)" }}
          >
            <FaLinkedin size={22} />
          </a>

        </div>
      </div>
    </footer>
  );
};

export default Footer;