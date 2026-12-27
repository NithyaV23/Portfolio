
import React from 'react';
import { motion } from 'framer-motion';
import { DownloadIcon } from './Icons';

const skills = [
  'React.js',
  'React Native',
  'JavaScript',
  'HTML5',
  'CSS3',
  'REST APIs',
  'Git & GitHub',
  'Jenkins',
  'CI/CD',
];

export const Hero: React.FC = () => {
const handleDownloadCV = () => {
  const link = document.createElement('a');

  link.href = `${import.meta.env.BASE_URL}Nithya_V_Frontend_Developer.pdf`;
  link.download = 'Nithya_V_Resume.pdf';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};


  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#080B16] text-white">

      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(79,70,229,0.16),transparent_35%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_80%,rgba(14,165,233,0.12),transparent_35%)]" />

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-28 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>

          {/* Availability */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm text-emerald-300">
              Software Developer | Frontend Developer | Open to Opportunities
            </span>
          </motion.div>

          {/* Introduction */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="text-gray-400 text-lg mb-4"
          >
            Hello, I'm
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-5"
          >
            Nithya{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-500">
              V.
            </span>
          </motion.h1>

          {/* Role */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl sm:text-3xl font-semibold text-gray-200 mb-6"
          >
            Software Developer | Frontend Developer
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-base sm:text-lg leading-8 max-w-xl mb-8"
          >
            I am a Software Developer with 2 years of experience
            building responsive web applications and mobile applications
            using React.js and React Native. I focus on creating
            user-friendly interfaces, reusable components, and
            high-performance digital experiences.
          </motion.p>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 text-sm rounded-lg border border-white/10 bg-white/5 text-gray-300 hover:border-blue-400/50 hover:text-blue-300 transition"
              >
                {skill}
              </span>
            ))}
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition shadow-lg shadow-blue-600/20"
            >
              View My Projects →
            </a>

            <button
              type="button"
              onClick={handleDownloadCV}
              className="px-7 py-3.5 rounded-xl border border-white/20 hover:bg-white/10 text-white font-semibold transition flex items-center gap-2"
            >
              <DownloadIcon className="w-4 h-4" />
              Download Resume
            </button>
          </motion.div>

          {/* Social Links */}
          <div className="flex gap-6 mt-9 text-sm text-gray-400">
            <a
              href="https://www.linkedin.com/in/nithyav-7051b7273/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-400 transition"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/NithyaV23"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-400 transition"
            >
              GitHub ↗
            </a>

           <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=nithyanithya12624@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-blue-400 transition"
>
  Email ↗
</a>
          </div>
        </div>

        {/* RIGHT PROFILE CARD */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          <div className="absolute -inset-5 bg-gradient-to-r from-blue-600/20 to-violet-600/20 blur-3xl rounded-full" />

          <div className="relative rounded-3xl border border-white/10 bg-[#111827]/90 p-7 sm:p-10 shadow-2xl">

            {/* Profile Header */}
            <div className="flex items-center justify-between mb-9">
              <div>
                <p className="text-gray-500 text-sm">
                  Developer Profile
                </p>
                <h3 className="text-xl font-bold mt-1">
                  Nithya V
                </h3>
              </div>

              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-400 text-xl font-bold">
                N
              </div>
            </div>

            <div className="space-y-6">

              {/* Experience */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">
                  Experience
                </p>
                <p className="text-2xl font-bold text-blue-400">
                  2 Years
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  Software & Frontend Development
                </p>
              </div>

              {/* Technologies */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                <p className="text-gray-500 text-xs uppercase tracking-widest mb-3">
                  Core Technologies
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    'React.js',
                    'React Native',
                    'JavaScript',
                    'HTML5',
                    'CSS3',
                    'REST APIs',
                    'Git & GitHub',
                    'Jenkins',
                    'CI/CD',
                    'Java',
                    'MySQL',
                  ].map((item) => (
                    <span
                      key={item}
                      className="px-3 py-2 rounded-lg bg-blue-500/10 text-blue-300 text-xs border border-blue-400/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Featured Projects */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                <p className="text-gray-500 text-xs uppercase tracking-widest mb-3">
                  Featured Projects
                </p>

                <div className="space-y-4">

                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                      01
                    </span>
                    <div>
                      <p className="text-sm font-semibold">
                        Benaka Gold
                      </p>
                      <p className="text-xs text-gray-500">
                        React.js Website
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center">
                      02
                    </span>
                    <div>
                      <p className="text-sm font-semibold">
                        G1 Gold
                      </p>
                      <p className="text-xs text-gray-500">
                        React.js & React Native
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-lg bg-violet-500/10 flex items-center justify-center">
                      03
                    </span>
                    <div>
                      <p className="text-sm font-semibold">
                        HRMS Application
                      </p>
                      <p className="text-xs text-gray-500">
                        React Native & REST APIs
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Location */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
              <span>📍 Bengaluru, India</span>
              <span className="text-emerald-400">
                ● Available for opportunities
              </span>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};
