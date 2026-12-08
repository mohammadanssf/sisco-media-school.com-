import React, { useEffect } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { CourseItem } from '../data/courses';

interface CourseModalProps {
  course: CourseItem | null;
  onClose: () => void;
  onApplyCourse: (courseTitle: string) => void;
}

export const CourseModal: React.FC<CourseModalProps> = ({ course, onClose, onApplyCourse }) => {
  useEffect(() => {
    if (!course) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04091A]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0A1638] text-white rounded-xl border border-white/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navy Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-[#07112B] text-white px-6 py-5 border-b border-white/15">
          <div>
            <div className="text-xs font-medium text-[#9CB4FF]">
              {course.categoryLabel} <span aria-hidden="true">·</span> {course.duration}{' '}
              <span aria-hidden="true">·</span> {course.format}
            </div>
            <h3 id="course-modal-title" className="font-display text-2xl font-bold mt-1">
              {course.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close syllabus details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 space-y-8">
          <div>
            <p className="text-base leading-relaxed text-slate-200">{course.shortDescription}</p>
            <p className="mt-3 text-sm font-medium text-[#9CB4FF]">{course.outcome}</p>
          </div>

          {/* Syllabus Modules */}
          <div>
            <h4 className="font-display text-lg font-bold text-white mb-4">
              Core Curriculum Modules
            </h4>
            <div className="divide-y divide-white/15 border-t border-b border-white/15">
              {course.modules.map((mod) => (
                <div key={mod.title} className="py-3.5">
                  <div className="text-sm font-semibold text-white">{mod.title}</div>
                  <div className="text-sm text-slate-300 mt-1">{mod.details}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Capstone & Career Paths */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#07112B] border border-white/15 rounded-lg p-5">
            <div>
              <div className="text-xs font-semibold text-[#9CB4FF] mb-1.5">Capstone Project</div>
              <p className="text-sm text-slate-200 leading-relaxed">{course.capstone}</p>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#9CB4FF] mb-1.5">Career Outcomes</div>
              <ul className="space-y-1.5">
                {course.careerRoles.map((role) => (
                  <li key={role} className="flex items-center gap-2 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#9CB4FF] shrink-0" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Modal Action Footer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div className="text-xs text-slate-300">
              <span className="font-semibold text-white">Software &amp; Stack:</span>{' '}
              {course.tools.join(', ')}
            </div>

            <button
              type="button"
              onClick={() => onApplyCourse(course.title)}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-[#07112B] bg-white hover:bg-[#E4EAFF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Join Now — Enquire
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
