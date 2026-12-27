
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type Job = {
  id: number;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
};

const experience: Job[] = [
  {
    id: 1,
    company: 'Ajavu Tech Pvt. Ltd.',
    role: 'Software Developer',
    period: 'January 2026 – Present',
    location: 'Bengaluru, India',
    description:
      'Working as a Software Developer, contributing to responsive web applications and cross-platform mobile application development using modern frontend technologies.',
    achievements: [
      'Developing responsive web applications using React.js, including Benaka Gold, G1 Gold and other company projects.',
      'Contributing to the development of the HRMS mobile application using React Native.',
      'Building reusable, component-based user interfaces with a focus on responsive design.',
      'Integrating REST APIs to connect frontend applications with backend services.',
      'Collaborating with team members to implement features and improve application functionality.',
      'Working with Jenkins for frontend build and deployment processes.',
    ],
    technologies: [
      'React.js',
      'React Native',
      'JavaScript',
      'HTML5',
      'CSS3',
      'REST APIs',
      'Git',
      'GitHub',
      'Jenkins',
    ],
  },
  {
    id: 2,
    company: 'Bright Ads Digital India Pvt. Ltd.',
    role: 'Frontend Developer',
    period: 'December 2024 – January 2026',
    location: 'Bengaluru, India',
    description:
      'Worked as a Frontend Developer, developing and maintaining responsive websites and creating user-friendly web interfaces using frontend technologies.',
    achievements: [
      'Developed responsive websites using HTML5, CSS3 and JavaScript.',
      'Worked on frontend development using React.js.',
      'Created responsive layouts for mobile, tablet and desktop devices.',
      'Developed and maintained website pages and reusable UI components.',
      'Worked on WordPress website development and customization.',
      'Improved website usability and cross-browser compatibility.',
    ],
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React.js',
      'WordPress',
      'Responsive Design',
    ],
  },
];

const SectionTag = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/5 mb-4">
    <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
    <span className="text-xs font-medium text-violet-400 uppercase tracking-widest">
      {children}
    </span>
  </div>
);

export const Experience: React.FC = () => {
  const [activeJob, setActiveJob] = useState(0);

  return (
    <section
      id="experience"
      className="relative py-16 sm:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#070714]" />
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute left-0 top-1/2 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-20"
        >
          <SectionTag>Experience</SectionTag>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
            Professional{' '}
            <span className="text-gradient">Journey</span>
          </h2>

          <p className="text-gray-500 max-w-xl mx-auto">
            2 years of experience building responsive web applications
            and developing user-friendly digital solutions.
          </p>
        </motion.div>

        {/* Experience Layout */}
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Company Selector */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-64 flex lg:flex-col flex-row gap-2 overflow-x-auto pb-2 lg:pb-0"
          >
            {experience.map((job, i) => (
              <button
                key={job.id}
                onClick={() => setActiveJob(i)}
                className={`relative flex-shrink-0 lg:flex-shrink text-left px-4 py-4 rounded-xl transition-all ${
                  activeJob === i
                    ? 'bg-violet-500/15 border border-violet-500/30 text-white'
                    : 'border border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/5'
                }`}
              >
                {activeJob === i && (
                  <motion.div
                    layoutId="activeJob"
                    className="absolute inset-0 rounded-xl bg-violet-500/10 border border-violet-500/20"
                  />
                )}

                <div className="relative z-10">
                  <div className="text-sm font-semibold whitespace-nowrap">
                    {job.company}
                  </div>

                  <div className="text-xs text-gray-500 mt-1 whitespace-nowrap">
                    {job.period}
                  </div>
                </div>
              </button>
            ))}
          </motion.div>

          {/* Job Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 min-w-0"
          >
            {experience.map((job, i) => (
              <motion.div
                key={job.id}
                initial={false}
                animate={{
                  opacity: activeJob === i ? 1 : 0,
                  y: activeJob === i ? 0 : 10,
                }}
                transition={{ duration: 0.3 }}
                className={activeJob === i ? 'block' : 'hidden'}
              >
                <div className="p-6 sm:p-8 rounded-2xl glass border border-white/5">

                  {/* Job Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white">
                        {job.role}
                      </h3>

                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className="text-violet-400 font-semibold">
                          {job.company}
                        </span>

                        <span className="text-gray-700">·</span>

                        <span className="text-gray-500 text-sm">
                          {job.location}
                        </span>
                      </div>
                    </div>

                    <span className="px-3 py-1.5 rounded-full text-sm text-gray-400 border border-white/10 bg-white/5 whitespace-nowrap">
                      {job.period}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {job.description}
                  </p>

                  {/* Achievements */}
                  <div className="mb-6">
                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">
                      Key Responsibilities & Achievements
                    </h4>

                    <ul className="space-y-3">
                      {job.achievements.map((achievement, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.08 }}
                          className="flex items-start gap-3 text-gray-400"
                        >
                          <span className="mt-1.5 flex-shrink-0">
                            <svg
                              className="w-3.5 h-3.5 text-violet-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2.5}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </span>

                          <span className="text-sm leading-relaxed">
                            {achievement}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                      Technologies
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {job.technologies.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};
