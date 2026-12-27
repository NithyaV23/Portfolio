
import React from 'react';
import { motion } from 'framer-motion';
import {
  AcademicCapIcon,
  TrophyIcon,
  CalendarDaysIcon,
  MapPinIcon,
  CheckCircleIcon,
  BookOpenIcon,
} from '@heroicons/react/24/outline';

const SectionTag = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-300">
    <span className="h-2 w-2 rounded-full bg-blue-400" />
    {children}
  </div>
);

const Education = () => {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#080d19] px-6 py-24 text-white"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <SectionTag>Education & Learning</SectionTag>

          <h2 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            My <span className="text-blue-400">Education</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400">
            My academic background and technical training have helped me
            build a strong foundation in software development.
          </p>
        </motion.div>

        {/* Academic Background */}
        <div>
          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-xl border border-blue-400/20 bg-blue-400/10 p-3">
              <AcademicCapIcon className="h-6 w-6 text-blue-400" />
            </div>

            <h3 className="text-2xl font-semibold">
              Academic Background
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Bachelor's Degree */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:border-blue-400/40 hover:bg-white/[0.06]"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div className="rounded-xl bg-blue-500/10 p-3">
                  <AcademicCapIcon className="h-7 w-7 text-blue-400" />
                </div>

                <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1 text-xs font-medium text-blue-300">
                  Bachelor's Degree
                </span>
              </div>

              <h4 className="text-xl font-bold leading-snug">
                Bachelor of Engineering
              </h4>

              <p className="mt-2 text-base font-medium text-blue-400">
                Computer Science & Engineering
              </p>

              <p className="mt-4 text-sm font-medium text-slate-200">
                Rrase College of Engineering
              </p>

              <p className="mt-1 text-sm text-slate-400">
                Anna University, Chennai
              </p>

              <div className="mt-7 space-y-3 border-t border-white/10 pt-5">
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <CalendarDaysIcon className="h-5 w-5 text-blue-400" />
                  June 2019 – July 2023
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <MapPinIcon className="h-5 w-5 text-blue-400" />
                  Chennai, Tamil Nadu
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <TrophyIcon className="h-5 w-5 text-amber-400" />
                  <span>
                    CGPA:{' '}
                    <span className="font-semibold text-white">
                      7.94 / 10
                    </span>
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Technical Training */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:border-violet-400/40 hover:bg-white/[0.06]"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div className="rounded-xl bg-violet-500/10 p-3">
                  <BookOpenIcon className="h-7 w-7 text-violet-400" />
                </div>

                <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-medium text-violet-300">
                  Technical Training
                </span>
              </div>

              <h4 className="text-xl font-bold leading-snug">
                Java Full Stack Development
              </h4>

              <p className="mt-2 text-base font-medium text-violet-400">
                Software Development Training
              </p>

              <p className="mt-4 text-sm font-medium text-slate-200">
                Besant Technologies
              </p>

              <p className="mt-1 text-sm text-slate-400">
                Technical Training Institute
              </p>

              <div className="mt-7 space-y-3 border-t border-white/10 pt-5">
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <CalendarDaysIcon className="h-5 w-5 text-violet-400" />
                  2023 – 2024
                </div>

                <div className="flex items-start gap-3 text-sm text-slate-400">
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" />
                  <span>
                    Core Java, JDBC, MySQL, JavaScript and React.js
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Statement */}
        <div className="mt-16 border-t border-white/10 pt-8 text-center">
          <p className="text-sm leading-7 text-slate-400">
            Continuously learning and improving my skills in React.js,
            React Native and modern frontend development.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Education;
