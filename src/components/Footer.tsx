
import React from 'react';
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons';

const personalInfo = {
  name: 'Nithya V',
  tagline:
    'Software Developer specializing in React.js, React Native, and responsive web and mobile application development.',
  github: 'https://github.com/NithyaV23',
  linkedin: 'https://www.linkedin.com/in/nithyav-7051b7273',
  email: 'nithyanithya12624@gmail.com',
  location: 'Bengaluru, Karnataka, India',
};

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-[#050510]">
      <div className="gradient-line mb-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">

          {/* About */}
          <div>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              {personalInfo.tagline}
            </p>

            <div className="flex gap-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-violet-400 hover:bg-violet-500/10 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-violet-400 hover:bg-violet-500/10 transition-all"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email"
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-violet-400 hover:bg-violet-500/10 transition-all"
              >
                <MailIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
              Navigation
            </h4>

            <ul className="space-y-2">
              {['about', 'experience', 'skills', 'projects', 'education', 'contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link}`}
                    className="text-sm text-gray-400 hover:text-violet-400 transition-colors capitalize"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
              Contact
            </h4>

            <ul className="space-y-3">
              <li>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-violet-400 transition-colors flex items-center gap-2"
                >
                  <MailIcon className="w-3.5 h-3.5" />
                  {personalInfo.email}
                </a>
              </li>

              <li className="flex items-center gap-2 text-sm text-gray-400">
                <span>📍</span>
                {personalInfo.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px bg-white/5 mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-gray-400">
          <p>
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
