import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { useState, useRef } from "react";


import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaPaperPlane,
} from "react-icons/fa";

import cv from "../../assets/Nardjes Anane.pdf";

const Contact = () => {
    const [status, setStatus] = useState("");
    const form = useRef<HTMLFormElement>(null);
    const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!form.current) return;

  emailjs
    .sendForm(
      "service_sensvct",
      "template_k6kmdbw",
      form.current,
      "IXI8tdwSiIaUUMDAz"
    )
    .then(() => {
  setStatus("✅ Message sent successfully!");
  form.current?.reset();
})
.catch((error) => {
  console.log(error);
  setStatus("❌ Failed to send message. Please try again.");
});
};
  return (
    <section id="contact" className="min-h-screen py-28 px-8">
      <div className="max-w-7xl mx-auto">

        {/* ================= TITLE ================= */}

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
            CONTACT
          </p>

          <br />

          <h2
            className="text-5xl font-black"
            style={{ color: "var(--text)" }}
          >
            Let's Work Together
          </h2>

          <br />

          <p
            className=" mx-auto text-lg leading-8"
            style={{ color: "var(--text-muted)" }}
          >
            I'm always interested in new opportunities, collaborations and
            exciting AI or Full-Stack projects. Feel free to contact me!
          </p>
        </motion.div>
<br/>
        {/* ================= CONTENT ================= */}

        <div className="grid lg:grid-cols-2 gap-12 ">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
            className="space-y-6"
          >

            {/* Email */}

            <a
              href="mailto:nardjesanane@gmail.com"
              className="flex items-center gap-5 rounded-3xl p-6 border transition-all duration-300 hover:-translate-y-2 hover:border-[var(--primary)]"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <FaEnvelope
                size={28}
                style={{ color: "var(--primary)" }}
              />

              <div>
                <h3
                  className="text-xl font-bold"
                  style={{ color: "var(--text)" }}
                >
                  Email
                </h3>

                <p style={{ color: "var(--text-muted)" }}>
                  nardjesanane@gmail.com
                </p>
              </div>
            </a>
<br/>
            {/* LinkedIn */}

            <a
              href="https://www.linkedin.com/in/nardjes-anane-a34b88359/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-5 rounded-3xl p-6 border transition-all duration-300 hover:-translate-y-2 hover:border-[var(--primary)]"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <FaLinkedin
                size={28}
                style={{ color: "var(--primary)" }}
              />

              <div>
                <h3
                  className="text-xl font-bold"
                  style={{ color: "var(--text)" }}
                >
                  LinkedIn
                </h3>

                <p style={{ color: "var(--text-muted)" }}>
                  Nardjes Anane
                </p>
              </div>
            </a>
<br/>
            {/* GitHub */}

            <a
              href="https://github.com/Nardjes2004"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-5 rounded-3xl p-6 border transition-all duration-300 hover:-translate-y-2 hover:border-[var(--primary)]"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <FaGithub
                size={28}
                style={{ color: "var(--primary)" }}
              />

              <div>
                <h3
                  className="text-xl font-bold"
                  style={{ color: "var(--text)" }}
                >
                  GitHub
                </h3>

                <p style={{ color: "var(--text-muted)" }}>
                  github.com/Nardjes2004
                </p>
              </div>
            </a>
<br/>
            {/* CV */}

            <a
              href={cv}
              download="Nardjes_Anane_CV.pdf"
              className="flex items-center gap-5 rounded-3xl p-6 border transition-all duration-300 hover:-translate-y-2 hover:border-[var(--primary)]"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <FaDownload
                size={28}
                style={{ color: "var(--primary)" }}
              />

              <div>
                <h3
                  className="text-xl font-bold"
                  style={{ color: "var(--text)" }}
                >
                  Download CV
                </h3>

                <p style={{ color: "var(--text-muted)" }}>
                  PDF Resume
                </p>
              </div>
            </a>

          </motion.div>

          {/* RIGHT */}

          <motion.form
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
            className="rounded-3xl p-8 border space-y-5 pb-20"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
            ref={form}
             onSubmit={sendEmail}
          >

            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              className="w-full rounded-xl p-4 bg-transparent border outline-none mb-5"
              style={{ borderColor: "var(--border)" }}
            />

            <input
              type="email"
              name="from_email"
              placeholder="Email Address"
              className="w-full rounded-xl p-4 bg-transparent border outline-none mb-5"
              style={{ borderColor: "var(--border)" }}
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="w-full rounded-xl p-4 bg-transparent border "
              style={{ borderColor: "var(--border)" }}
            />

            <textarea
              rows={6}
              name="message"
              placeholder="Your Message..."
              className="w-full rounded-xl p-4 bg-transparent border outline-none resize-none "
              style={{ borderColor: "var(--border)" }}
            />

            <button
              type="submit"
              className="w-full rounded-xl py-4 font-bold flex justify-center items-center gap-3 transition-all duration-300 hover:scale-[1.02]"
              style={{
                background:
                  "linear-gradient(90deg,var(--primary),var(--secondary))",
                color: "white",
              }}
            >
              <FaPaperPlane />
              Send Message
            </button>
            <br/>
            {status && (
  <p
    className="mt-4 text-center font-medium"
    style={{
      color: status.includes("✅")
        ? "#22c55e"
        : "#ef4444",
    }}
  >
    {status}
  </p>
)}
<br/>
          </motion.form>

        </div>

      </div>
    </section>
  );
};

export default Contact;