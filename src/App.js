import React from "react";
import { motion } from "framer-motion";
import agriverse from "./assets/agriverse.png";

import {
  Github,
  Linkedin,
  Mail,
  Download,
  ExternalLink,
} from "lucide-react";
import Typewriter from "typewriter-effect";
import profile from "./assets/profile.png";

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-white font-sans overflow-x-hidden">

      {/* 🌌 STAR BACKGROUND */}
      <div className="fixed inset-0 -z-10">
        {[...Array(80)].map((_, i) => (
          <span
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-60 animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* 🔝 NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur border-b border-slate-800">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-xl font-bold text-violet-400">Aastha Arora</h1>
          <div className="flex gap-6 text-slate-300">
            <a href="#home" className="hover:text-violet-400">Home</a>
            <a href="#projects" className="hover:text-violet-400">Projects</a>
            <a href="#skills" className="hover:text-violet-400">Skills</a>
            <a href="#certifications" className="hover:text-violet-400">Certifications</a>
            <a href="#contact" className="hover:text-violet-400">Contact</a>
          </div>
        </div>
      </nav>

      {/* 🏠 HERO */}
      <section
        id="home"
        className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-16 px-8 pt-28"
      >
        {/* IMAGE */}
        <div className="relative">
          <div className="absolute inset-0 bg-violet-600 blur-3xl opacity-50 rounded-full"></div>
          <img
            src={profile}
            alt="Aastha Arora"
            className="relative w-64 h-64 rounded-full border-4 border-violet-500 object-cover"
          />
        </div>

        {/* TEXT */}
        <div className="max-w-xl text-center md:text-left">
          <h1 className="text-5xl font-bold">
            Hi, I’m <span className="text-violet-400">Aastha Arora</span>
          </h1>

          <div className="text-xl mt-4 text-slate-300">
            <Typewriter
              options={{
                strings: [
                  "Aspiring Software Engineer",
                  "Frontend Developer",
                  "Tech & Innovation Enthusiast",
                ],
                autoStart: true,
                loop: true,
              }}
            />
          </div>

          <p className="mt-3 text-slate-400">
            B.Tech CSIT • AITR Indore
          </p>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-8 justify-center md:justify-start">
            <a
              href="/AASTHA_ARORA_RESUME.pdf"
              download="Aastha_Arora_Resume.pdf"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700"
            >
              <Download size={18} /> Resume
            </a>

            <a
              href="#contact"
              className="px-6 py-3 rounded-xl border border-slate-700 hover:bg-slate-800"
            >
              Contact
            </a>
          </div>

          {/* SOCIALS */}
          <div className="flex gap-6 mt-6 justify-center md:justify-start text-slate-400">
            <a href="https://github.com/aroraaastha" target="_blank" rel="noreferrer">
              <Github />
            </a>
            <a
              href="https://www.linkedin.com/in/aastha-arora-079373310"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin />
            </a>
            <a href="mailto:aasthaarora220972@acropolis.in">
              <Mail />
            </a>
          </div>
        </div>
      </section>

      {/* 🌾 PROJECTS */}
<section id="projects" className="py-24 max-w-6xl mx-auto px-6">
  <h2 className="text-4xl font-bold text-center mb-14">
    Featured <span className="text-violet-400">Project</span>
  </h2>

  <motion.div
    whileHover={{ y: -8 }}
    transition={{ type: "spring", stiffness: 200 }}
    className="grid md:grid-cols-2 gap-10 bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden shadow-xl"
  >
    {/* 🖼 IMAGE */}
          <div className="relative">
            <img
              src={agriverse}
              alt="AgriVerse Project"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-black/30 to-transparent"></div>
            <span className="absolute top-4 left-4 px-4 py-1 text-xs rounded-full bg-green-500/20 text-green-300 border border-green-500/30">
              🌱 Minor Project
            </span>
          </div>
    {/* 📄 Project Content */}
    <div className="p-10 flex flex-col justify-center">
      <h3 className="text-3xl font-bold text-violet-400 mb-4">
        AgriVerse
      </h3>

      <p className="text-slate-300 leading-relaxed mb-4">
        <strong>AgriVerse</strong> is a digital agriculture platform that empowers
        farmers by directly connecting them with consumers and retailers —
        eliminating middlemen and ensuring fair pricing.
      </p>

      <p className="text-slate-400 text-sm mb-6">
        The platform supports real-time bidding, multilingual browsing,
        delivery tracking, secure payments, smart scheduling, and feedback
        systems — all in a user-friendly environment.
      </p>

      {/* 🚀 Key Highlights */}
      <ul className="grid grid-cols-2 gap-3 text-sm text-slate-300 mb-6">
        <li>🌐 Multilingual Dashboard</li>
        <li>🛒 Real-time Bidding</li>
        <li>🚚 Live Delivery Tracking</li>
        <li>💳 Secure Payments</li>
        <li>📅 Smart Calendar</li>
        <li>⭐ Feedback & Dispute System</li>
      </ul>

      {/* 🛠 Tech Stack */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          "React Native",
          "JavaScript",
          "Node.js",
          "Express",
          "MySQL",
          "MongoDB",
          "Firebase",
          "Google Maps API",
        ].map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 text-xs rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* 🌐 Buttons */}
      <div className="flex gap-4 mb-4">
        <a
          href="https://github.com/aroraaastha/Agriverse"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700"
        >
          View Code on GitHub <ExternalLink size={16} />
        </a>

        {/* Uncomment if you deploy a live demo later */}
        {/* 
        <a
          href="https://your-live-demo.link"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700"
        >
          Live Demo <ExternalLink size={16} />
        </a>
        */}
      </div>

      {/* 🌟 Impact Line */}
      <p className="text-sm italic text-slate-400">
        Built to address real agricultural market challenges — improving access,
        transparency, and livelihood for farmers.
      </p>
    </div>
  </motion.div>
</section>


      {/* 🧠 SKILLS */}
      <section id="skills" className="py-20 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-10 text-center">Skills</h2>

        {[
          { name: "JavaScript", level: "85%" },
          { name: "React.js", level: "80%" },
          { name: "Node.js", level: "75%" },
          { name: "DBMS / MySQL", level: "80%" },
          { name: "HTML & CSS", level: "90%" },
          { name: "Git & GitHub", level: "85%" },
        ].map((skill) => (
          <div key={skill.name} className="mb-6">
            <div className="flex justify-between mb-2">
              <span>{skill.name}</span>
              <span>{skill.level}</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-3">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: skill.level }}
                transition={{ duration: 1.5 }}
                className="h-3 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
              />
            </div>
          </div>
        ))}
      </section>

     {/* 🎓 CERTIFICATIONS */}
<section id="certifications" className="py-20 bg-slate-900/60">
  <h2 className="text-3xl font-semibold mb-12 text-center">
    Certifications & Achievements
  </h2>

  <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
    {[
      { title: "NPTEL – Database Management System", file: "/certificates/nptel-dbms.jpg" },
      { title: "NPTEL – Cloud Computing", file: "/certificates/nptel-cloud.pdf" },
      { title: "Oracle Certification", file: "/certificates/oracle.jpeg" },
      { title: "Ideathon – 1st Position (Adani University)", file: "/certificates/ideathon-adani.jpg" },
      { title: "Hackathon Finalist – RECKON 6.0", file: "/certificates/hackathon-reckon.jpeg" },
    ].map((cert, i) => (
      <motion.a
        key={i}
        href={cert.file}
        download
        whileHover={{ scale: 1.05 }}
        className="bg-black border border-slate-800 rounded-xl p-6 hover:border-violet-500 transition cursor-pointer"
      >
        <p className="text-lg text-slate-200 mb-4">
          📜 {cert.title}
        </p>
        <span className="inline-flex items-center gap-2 text-violet-400">
          Download Certificate <Download size={16} />
        </span>
      </motion.a>
    ))}
  </div>
</section>


   {/* 📬 GET IN TOUCH */}
      <section
        id="contact"
        className="relative py-32 flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 w-[520px] h-[520px] -translate-x-1/2 -translate-y-1/2 bg-violet-600/25 blur-3xl rounded-full"></div>
          <div className="absolute bottom-20 right-24 w-80 h-80 bg-fuchsia-500/15 blur-3xl rounded-full"></div>
        </div>

        <div className="bg-black/60 backdrop-blur-xl border border-slate-800 rounded-3xl px-12 py-16 max-w-xl w-full text-center shadow-2xl">
          <h2 className="text-4xl font-bold mb-3">
            Let’s <span className="text-violet-400">Connect</span> 💜
          </h2>

          <p className="text-slate-400 mb-10">
            Open to collaborations, learning opportunities, and impactful work.
          </p>

          <div className="space-y-5">
            <a
              href="mailto:aasthaarora796@gmail.com"
              className="flex items-center justify-center gap-4 px-6 py-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-violet-500 transition"
            >
              <Mail className="text-violet-400" />
              <span>aasthaarora796@gmail.com</span>
            </a>

            <a
              href="tel:7999412478"
              className="flex items-center justify-center gap-4 px-6 py-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-violet-500 transition"
            >
              <span className="text-violet-400">📞</span>
              <span>+91 79994 12478</span>
            </a>

            <div className="flex items-center justify-center gap-4 px-6 py-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-violet-400">📍</span>
              <span>Indore, India</span>
            </div>
          </div>

          <p className="mt-12 text-sm md:text-base text-slate-400 italic leading-relaxed">
            Actively seeking meaningful opportunities that challenge me,
            help me grow, and allow me to create real impact ✨
          </p>

          <p className="mt-6 text-xs text-slate-500">
            Crafted with 💜 by Aastha Arora
          </p>
        </div>
      </section>
    </div>
  );
}