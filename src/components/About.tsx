
import React from 'react';
import { motion } from 'framer-motion';
import {
  BoltIcon,
  PaintBrushIcon,
  CpuChipIcon,
  RocketLaunchIcon,
  MapPinIcon,
} from '@heroicons/react/24/outline';

import {
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from './Icons';

import profileImage from '../images/profile.jpg';

const SectionTag = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/5 mb-4">
    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
    <span className="text-xs font-medium text-blue-400 uppercase tracking-widest">
      {children}
    </span>
  </div>
);

export const About: React.FC = () => {
  const cards = [
    {
      icon: <BoltIcon className="w-6 h-6" />,
      title: 'Responsive Development',
      desc: 'Building responsive web applications that work smoothly across mobile, tablet and desktop devices.',
    },
    {
      icon: <PaintBrushIcon className="w-6 h-6" />,
      title: 'User-Friendly Interfaces',
      desc: 'Creating clean, reusable UI components and intuitive user experiences using React.js.',
    },
    {
      icon: <CpuChipIcon className="w-6 h-6" />,
      title: 'Modern Technologies',
      desc: 'Working with React.js, React Native, JavaScript, REST APIs and modern frontend technologies.',
    },
    {
      icon: <RocketLaunchIcon className="w-6 h-6" />,
      title: 'Performance & Deployment',
      desc: 'Improving website performance, SEO and managing frontend deployments using Jenkins and CI/CD.',
    },
  ];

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
    'Java',
    'MySQL',
  ];

  const stats = [
    { value: '2 Years', label: 'Experience' },
    { value: '5+', label: 'Web Applications' },
    { value: '3', label: 'Featured Projects' },
  ];

  const socialLinks = [
    {
      icon: <GithubIcon className="w-5 h-5" />,
      href: 'https://github.com/NithyaV23',
      label: 'GitHub',
    },
    {
      icon: <LinkedinIcon className="w-5 h-5" />,
      href: 'https://www.linkedin.com/in/nithyav-7051b7273/',
      label: 'LinkedIn',
    },
   {
  icon: <MailIcon className="w-5 h-5" />,
  href: 'https://mail.google.com/mail/?view=cm&fs=1&to=nithyanithya12624@gmail.com',
  label: 'Email',
},
  ];

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-[#080B16] overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-dots opacity-10" />

      <div className="absolute right-0 top-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />

      <div className="absolute left-0 bottom-0 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-20"
        >
          <SectionTag>About Me</SectionTag>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
            Get to Know{' '}
            <span className="text-gradient">
              Me Better
            </span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto leading-relaxed">
            Software Developer and Frontend Developer passionate about
            building modern web applications, responsive interfaces
            and meaningful digital experiences.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT SIDE - PROFILE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            {/* Profile Image */}
            <div className="relative mb-8">
              <div className="relative w-36 h-36 sm:w-48 sm:h-48 mx-auto lg:mx-0">

                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600 to-violet-600 blur-xl opacity-40" />

                <div className="relative w-full h-full rounded-3xl border border-blue-500/20 overflow-hidden">
                  <img
                    src={profileImage}
                    alt="Nithya V - Software Developer and Frontend Developer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Availability Badge */}
                <div className="absolute -bottom-2 -right-2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0d0d1a] border border-emerald-500/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-emerald-400 font-medium">
                    Available
                  </span>
                </div>

              </div>
            </div>

            {/* Personal Details */}
            <div className="space-y-2 lg:text-left text-center mb-6">
              <h3 className="text-2xl font-bold text-white">
                Nithya V
              </h3>

              <p className="text-blue-400 font-medium">
                Software Developer | Frontend Developer
              </p>

              <div className="flex items-center gap-2 text-gray-500 lg:justify-start justify-center">
                <MapPinIcon className="w-4 h-4" />

                <span className="text-sm">
                  Bengaluru, Karnataka, India
                </span>
              </div>
            </div>

            {/* Bio */}
            <p className="text-gray-400 leading-relaxed mb-6 lg:text-left text-center">
              I am a Software Developer and Frontend Developer with
              2 years of experience in developing responsive web
              applications and cross-platform mobile applications
              using React.js and React Native.

              <br /><br />

              I have experience in building reusable UI components,
              integrating REST APIs, improving website performance,
              implementing SEO techniques and managing deployments
              using Jenkins and CI/CD.

              <br /><br />

              I enjoy learning new technologies and creating
              user-friendly digital solutions.
            </p>

            {/* Social Links */}
            <div className="flex gap-3 lg:justify-start justify-center">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.label === 'Email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="p-3 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-blue-400 hover:border-blue-500/30 transition-all"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>

          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >

            {/* Feature Cards */}
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-500/30 transition-all group"
              >
                <div className="mb-4 text-blue-400 group-hover:text-violet-400 transition-colors">
                  {card.icon}
                </div>

                <h4 className="font-semibold text-white text-base mb-2">
                  {card.title}
                </h4>

                <p className="text-sm text-gray-400 leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            ))}

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="col-span-1 sm:col-span-2 p-6 rounded-2xl bg-gradient-to-r from-blue-600/10 to-violet-600/10 border border-blue-500/20"
            >
              <h4 className="text-white font-semibold mb-5">
                Technical Skills
              </h4>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300 hover:text-blue-300 hover:border-blue-400/30 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="col-span-1 sm:col-span-2 p-6 rounded-2xl bg-gradient-to-r from-blue-600/10 to-violet-600/10 border border-blue-500/20"
            >
              <div className="grid grid-cols-3 gap-4 text-center">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-xl sm:text-2xl font-black text-gradient">
                      {stat.value}
                    </div>

                    <div className="text-xs text-gray-500 mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
