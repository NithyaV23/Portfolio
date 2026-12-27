
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRightIcon,
  ArrowTopRightOnSquareIcon,
  XMarkIcon,
  CheckCircleIcon,
  CodeBracketIcon,
  DevicePhoneMobileIcon,
  GlobeAltIcon,
  BuildingOffice2Icon,
  BriefcaseIcon,
} from '@heroicons/react/24/outline';

type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  role: string;
  technologies: string[];
  contributions: string[];
  link?: string;
  projectType: string;
  accent: string;
  icon: 'web' | 'mobile' | 'hrms';
};

const projects: Project[] = [
  {
    id: 'benaka',
    title: 'Benaka Gold',
    subtitle: 'Production Website',
    category: 'Web Development',
    description:
      'Contributed to the development and enhancement of a production website for a gold company using React.js. Focused on responsive user interfaces, reusable components, SEO improvements, website performance, and production updates.',
    role: 'Frontend Development',
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Jenkins'],
    contributions: [
      'Developed and enhanced responsive website sections.',
      'Implemented reusable UI components and layouts.',
      'Worked on SEO improvements, metadata, and structured content.',
      'Improved website responsiveness across devices.',
      'Supported production updates and deployment workflows.',
    ],
    link: 'https://benakagoldcompany.com',
    projectType: 'Live Production Website',
    accent: 'amber',
    icon: 'web',
  },
  {
    id: 'g1',
    title: 'G1 Gold',
    subtitle: 'Website & Mobile Application',
    category: 'Web & Mobile Development',
    description:
      'Contributed to the development and enhancement of the G1 Gold production website using React.js and its companion mobile application using React Native. Worked on responsive interfaces, reusable components, and user-friendly application experiences.',
    role: 'Frontend & Mobile Application Development',
    technologies: ['React.js', 'React Native', 'JavaScript', 'HTML5', 'CSS3'],
    contributions: [
      'Contributed to production website development using React.js.',
      'Worked on mobile application UI using React Native.',
      'Developed and enhanced reusable interface components.',
      'Implemented responsive layouts for different screen sizes.',
      'Supported application improvements and maintenance.',
    ],
    link: 'https://g1gold.com',
    projectType: 'Live Website & Mobile Application',
    accent: 'blue',
    icon: 'mobile',
  },
  {
    id: 'hrms',
    title: 'HRMS Application',
    subtitle: 'Human Resource Management System',
    category: 'Mobile Application Development',
    description:
      'Worked on an internal company Human Resource Management System application using React Native. The application supports employee management, attendance tracking, leave applications, and leave approval workflows.',
    role: 'React Native Development',
    technologies: ['React Native', 'JavaScript', 'REST APIs', 'AsyncStorage'],
    contributions: [
      'Developed employee management screens and features.',
      'Implemented attendance check-in and check-out functionality.',
      'Worked on attendance history and tracking screens.',
      'Implemented leave application and leave history modules.',
      'Worked on leave approval workflows and API integration.',
      'Used AsyncStorage for local application data management.',
    ],
    projectType: 'Internal Company Project',
    accent: 'violet',
    icon: 'hrms',
  },
];

const accentStyles = {
  amber: {
    icon: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    line: 'bg-amber-400',
    tag: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    glow: 'group-hover:border-amber-500/40',
  },
  blue: {
    icon: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    line: 'bg-blue-400',
    tag: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
    glow: 'group-hover:border-blue-500/40',
  },
  violet: {
    icon: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    line: 'bg-violet-400',
    tag: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
    glow: 'group-hover:border-violet-500/40',
  },
};

const SectionTag = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium">
    <span className="w-2 h-2 rounded-full bg-blue-400" />
    {children}
  </div>
);

const ProjectIcon = ({ icon }: { icon: Project['icon'] }) => {
  if (icon === 'mobile') {
    return <DevicePhoneMobileIcon className="w-7 h-7" />;
  }

  if (icon === 'hrms') {
    return <BuildingOffice2Icon className="w-7 h-7" />;
  }

  return <GlobeAltIcon className="w-7 h-7" />;
};

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <SectionTag>Professional Experience</SectionTag>

          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Featured <span className="text-blue-400">Projects</span>
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-slate-400 leading-7">
            A selection of production web applications, mobile development
            work, and internal business solutions I have contributed to.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, index) => {
            const style = accentStyles[project.accent as keyof typeof accentStyles];

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className={`group relative flex flex-col rounded-2xl border border-white/10 bg-[#111827] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-2 ${style.glow}`}
              >
                {/* Top Accent */}
                <div className={`absolute top-0 left-7 right-7 h-[2px] rounded-full ${style.line}`} />

                {/* Project Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className={`w-14 h-14 rounded-xl border flex items-center justify-center ${style.icon}`}>
                    <ProjectIcon icon={project.icon} />
                  </div>

                  <span className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-400">
                    {project.id === 'hrms' ? 'Internal Project' : 'Production'}
                  </span>
                </div>

                {/* Title */}
                <div className="mt-7">
                  <p className="text-sm font-medium text-blue-400">
                    {project.category}
                  </p>

                  <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {project.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="mt-5 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6">
                  <h4 className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                    Technologies
                  </h4>

                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1.5 rounded-lg text-xs border ${style.tag}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-auto pt-6">
                  <div className="border-t border-white/10 pt-5 flex items-center justify-between gap-3">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-blue-400 transition-colors"
                    >
                      View Contributions
                      <ArrowUpRightIcon className="w-4 h-4" />
                    </button>

                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        Live Site
                        <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                      </a>
                    ) : (
                      <span className="text-xs text-slate-500">
                        Private Project
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Project Details Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.25 }}
                onClick={(event) => event.stopPropagation()}
                className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#111827] border border-white/10 shadow-2xl"
              >
                {/* Modal Header */}
                <div className="sticky top-0 z-10 flex items-center justify-between gap-4 p-5 sm:p-6 bg-[#111827]/95 backdrop-blur border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${accentStyles[selectedProject.accent as keyof typeof accentStyles].icon}`}>
                      <ProjectIcon icon={selectedProject.icon} />
                    </div>

                    <div>
                      <p className="text-xs text-blue-400">
                        {selectedProject.category}
                      </p>
                      <h3 className="text-lg font-bold text-white">
                        {selectedProject.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="w-9 h-9 flex-shrink-0 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center"
                  >
                    <XMarkIcon className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <BriefcaseIcon className="w-4 h-4" />
                    {selectedProject.role}
                  </div>

                  <p className="mt-5 text-slate-400 leading-7">
                    {selectedProject.description}
                  </p>

                  <h4 className="mt-8 text-white font-semibold flex items-center gap-2">
                    <CodeBracketIcon className="w-5 h-5 text-blue-400" />
                    Key Contributions
                  </h4>

                  <ul className="mt-4 space-y-3">
                    {selectedProject.contributions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-slate-300 leading-6"
                      >
                        <CheckCircleIcon className="w-5 h-5 flex-shrink-0 text-blue-400 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-8 text-white font-semibold">
                    Technologies Used
                  </h4>

                  <div className="flex flex-wrap gap-2 mt-3">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Availability */}
                  <div className="mt-8 p-4 rounded-xl border border-white/10 bg-white/[0.03] flex items-center gap-3">
                    {selectedProject.link ? (
                      <GlobeAltIcon className="w-6 h-6 text-green-400 flex-shrink-0" />
                    ) : (
                      <BuildingOffice2Icon className="w-6 h-6 text-violet-400 flex-shrink-0" />
                    )}

                    <div>
                      <p className="text-sm text-white font-medium">
                        {selectedProject.projectType}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        {selectedProject.link
                          ? 'Available to view online.'
                          : 'Developed for internal company use. Not publicly available.'}
                      </p>
                    </div>
                  </div>

                  {selectedProject.link && (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-7 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
                    >
                      Visit Live Website
                      <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
