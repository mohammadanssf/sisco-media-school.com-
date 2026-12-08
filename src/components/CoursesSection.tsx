import React, { useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { COURSES, CourseCategory, CourseItem } from '../data/courses';

interface CoursesSectionProps {
  onSelectCourse: (course: CourseItem) => void;
  onEnquireCourse: (courseTitle: string) => void;
}

const FILTER_OPTIONS: { id: CourseCategory; label: string }[] = [
  { id: 'all', label: 'All Programs' },
  { id: 'design', label: 'Design & UI/UX' },
  { id: 'media', label: 'Marketing & Video' },
  { id: 'ai', label: 'AI & Tech' },
];

export const CoursesSection: React.FC<CoursesSectionProps> = ({
  onSelectCourse,
  onEnquireCourse,
}) => {
  const [filter, setFilter] = useState<CourseCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredCourses =
    filter === 'all' ? COURSES : COURSES.filter((course) => course.category === filter);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="courses"
      className="bg-[#07112B] text-white py-20 lg:py-28 border-b border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-white/15">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#9CB4FF] tracking-wide mb-3">
              Courses &amp; Programs
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.15]">
              Industry-focused programs built for creative careers.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter courses by discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#0D1B42] border border-white/15 rounded-lg self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilter(option.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9CB4FF] ${
                    isActive
                      ? 'bg-white text-[#07112B] font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Courses Grid: balanced 6-col layout for 5 courses (3 + 2 wide) when 'all' */}
        <div
          className={`mt-10 grid gap-6 ${
            filter === 'all'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-6'
              : filteredCourses.length === 1
                ? 'grid-cols-1 max-w-2xl'
                : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {filteredCourses.map((course, idx) => {
            const spanClass =
              filter === 'all'
                ? idx < 3
                  ? 'lg:col-span-2'
                  : 'lg:col-span-3'
                : '';

            const isImgFailed = failedImages[course.id];

            return (
              <article
                key={course.id}
                className={`${spanClass} group flex flex-col bg-[#0D1B42] border border-white/15 hover:border-[#9CB4FF]/60 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5`}
              >
                {/* 4:3 Media Frame */}
                <button
                  type="button"
                  onClick={() => onSelectCourse(course)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#060E24] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#9CB4FF]"
                  aria-label={`View syllabus for ${course.title}`}
                >
                  {!isImgFailed ? (
                    <img
                      src={course.image}
                      alt={course.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(course.id)}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#07112B] to-[#1D2B7F] text-white">
                      <BookOpen className="w-8 h-8 text-[#9CB4FF] mb-2" />
                      <span className="font-display font-semibold text-base">{course.title}</span>
                    </div>
                  )}
                </button>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  {/* Unboxed clean metadata line (zero pills) */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300">
                    <span className="text-[#9CB4FF] font-semibold">{course.categoryLabel}</span>
                    <span aria-hidden="true" className="text-slate-500">
                      ·
                    </span>
                    <span className="tabular-nums">{course.duration}</span>
                    <span aria-hidden="true" className="text-slate-500">
                      ·
                    </span>
                    <span>{course.format}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-bold text-white tracking-tight">
                    {course.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300 flex-1">
                    {course.shortDescription}
                  </p>

                  {/* Tools line as clean unboxed inline typography */}
                  <div className="mt-5 pt-4 border-t border-white/10 text-xs text-slate-300">
                    <span className="font-semibold text-white mr-1.5">Tools:</span>
                    {course.tools.join(' · ')}
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectCourse(course)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-white hover:text-[#9CB4FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9CB4FF] rounded-sm"
                    >
                      View Syllabus
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onEnquireCourse(course.title)}
                      className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-sm font-semibold text-[#07112B] bg-white hover:bg-[#E4EAFF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9CB4FF]"
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
