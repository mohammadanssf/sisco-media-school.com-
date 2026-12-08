import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { COURSES } from '../data/courses';

interface ContactSectionProps {
  selectedCourseTitle: string;
  onCourseTitleChange: (title: string) => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  course?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedCourseTitle,
  onCourseTitleChange,
  nameInputRef,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [learningMode, setLearningMode] = useState<'On-Campus (Kerala)' | 'Online Live Cohort'>(
    'On-Campus (Kerala)',
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (selectedCourseTitle) {
      setErrors((prev) => ({ ...prev, course: undefined }));
    }
  }, [selectedCourseTitle]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!selectedCourseTitle) {
      nextErrors.course = 'Please select a course or counselling option.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      const code = `SISCO-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedRef(code);
      setIsSubmitting(false);
    }, 350);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setFullName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  return (
    <section id="contact" className="bg-[#07112B] text-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Admissions Details Panel (Elevated Dark Navy) */}
          <div className="lg:col-span-5 bg-[#0E1E4B] border border-white/15 text-white rounded-xl p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="mb-6 inline-flex items-center gap-3.5">
                <div className="bg-white rounded-xl p-1.5 shrink-0">
                  <img
                    src="/assets/aistudio/WhatsApp_Image_2026-09-09_at_4.09.26_PM_ef196aa2.jpeg"
                    alt="SISCO Logo"
                    className="h-14 w-14 object-contain"
                  />
                </div>
                <p className="text-sm font-semibold text-[#9CB4FF] tracking-wide">
                  Admissions &amp; Enquiries
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15]">
                Start your creative journey in Kerala.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                Have questions about syllabus structure, upcoming batch dates, or career tracks?
                Reach our academic advisors directly or submit the enquiry form.
              </p>

              <div className="mt-10 space-y-6 border-t border-white/15 pt-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#9CB4FF]" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-400">Phone Number</div>
                    <a
                      href="tel:+919847054321"
                      className="block mt-0.5 text-base font-semibold text-white hover:text-[#9CB4FF] transition-colors tabular-nums"
                    >
                      +91 98470 54321
                    </a>
                    <a
                      href="tel:+914842345678"
                      className="block text-sm text-slate-300 hover:text-white transition-colors tabular-nums"
                    >
                      +91 484 234 5678
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#9CB4FF]" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-400">Email Address</div>
                    <a
                      href="mailto:admissions@siscomediaschool.in"
                      className="block mt-0.5 text-base font-semibold text-white hover:text-[#9CB4FF] transition-colors break-all"
                    >
                      admissions@siscomediaschool.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#9CB4FF]" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-400">Location</div>
                    <p className="mt-0.5 text-base font-semibold text-white">Kerala, India</p>
                    <p className="text-sm text-slate-300">
                      SISCO Creative Studio Campus, Ernakulam &amp; Kozhikode
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/15 text-xs text-slate-400">
              Studio Counseling Hours: Monday – Saturday, 9:30 AM – 6:00 PM IST
            </div>
          </div>

          {/* Right Interactive Enquiry Form Panel (Dark Navy Blue Surface) */}
          <div className="lg:col-span-7 bg-[#0D1B42] border border-white/15 rounded-xl p-8 sm:p-10">
            {submittedRef ? (
              <div className="h-full flex flex-col justify-center py-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 text-[#9CB4FF] mb-5">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Enquiry Received
                </h3>
                <p className="mt-3 text-base text-slate-300 leading-relaxed max-w-lg">
                  Thank you, <strong className="text-white">{fullName}</strong>. Our Kerala
                  admissions advisor will contact you shortly regarding{' '}
                  <strong className="text-white">{selectedCourseTitle}</strong> ({learningMode}).
                </p>

                <div className="mt-6 bg-[#07112B] border border-white/15 rounded-lg p-5 space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-400">Reference ID</span>
                    <span className="font-mono font-semibold text-white tabular-nums">
                      {submittedRef}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-400">Program</span>
                    <span className="font-semibold text-white">{selectedCourseTitle}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-400">Contact Email</span>
                    <span className="font-medium text-white">{email}</span>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-sm font-semibold text-[#07112B] bg-white hover:bg-[#E4EAFF] rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Course Enquiry Form
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    Fill in your details to receive the full fee guide, batch schedule, and a
                    studio counseling call.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-semibold text-white mb-1.5"
                    >
                      Full Name <span className="text-[#9CB4FF]">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="enquiry-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      placeholder="e.g. Arjun Menon"
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#07112B] text-white placeholder:text-slate-400 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-[#9CB4FF]/30 ${
                        errors.fullName
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-white/20 focus:border-[#9CB4FF]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-300">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-semibold text-white mb-1.5"
                    >
                      Phone Number <span className="text-[#9CB4FF]">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="+91 98470 00000"
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#07112B] text-white placeholder:text-slate-400 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-[#9CB4FF]/30 ${
                        errors.phone
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-white/20 focus:border-[#9CB4FF]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-300">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-sm font-semibold text-white mb-1.5"
                    >
                      Email Address <span className="text-[#9CB4FF]">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#07112B] text-white placeholder:text-slate-400 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-[#9CB4FF]/30 ${
                        errors.email
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-white/20 focus:border-[#9CB4FF]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-300">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Course Selection */}
                  <div>
                    <label
                      htmlFor="enquiry-course"
                      className="block text-sm font-semibold text-white mb-1.5"
                    >
                      Select Course <span className="text-[#9CB4FF]">*</span>
                    </label>
                    <select
                      id="enquiry-course"
                      value={selectedCourseTitle}
                      onChange={(e) => onCourseTitleChange(e.target.value)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#07112B] text-white rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-[#9CB4FF]/30 ${
                        errors.course
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-white/20 focus:border-[#9CB4FF]'
                      }`}
                    >
                      <option value="">Choose a program...</option>
                      {COURSES.map((course) => (
                        <option key={course.id} value={course.title}>
                          {course.title}
                        </option>
                      ))}
                      <option value="General Career Counselling">General Career Counselling</option>
                    </select>
                    {errors.course && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-300">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.course}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Preferred Learning Mode */}
                <div>
                  <span className="block text-sm font-semibold text-white mb-2">
                    Preferred Learning Format
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(['On-Campus (Kerala)', 'Online Live Cohort'] as const).map((mode) => {
                      const active = learningMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setLearningMode(mode)}
                          className={`min-h-[44px] px-4 py-2.5 text-sm font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-white text-[#07112B] border-white font-semibold'
                              : 'bg-[#07112B] text-slate-300 border-white/20 hover:border-white/45 hover:text-white'
                          }`}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-sm font-semibold text-white mb-1.5"
                  >
                    Questions or Background (Optional)
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your current background or preferred batch timing..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#07112B] text-white placeholder:text-slate-400 rounded-lg border border-white/20 focus:border-[#9CB4FF] focus:outline-none focus:ring-2 focus:ring-[#9CB4FF]/30 resize-y"
                  />
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 text-sm font-semibold text-[#07112B] bg-white hover:bg-[#E4EAFF] active:scale-[0.98] disabled:opacity-60 rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9CB4FF]"
                  >
                    {isSubmitting ? 'Submitting...' : 'Join Now'}
                    <Send className="w-4 h-4" />
                  </button>

                  <span className="text-xs text-slate-400">
                    Admissions team responds within 1 business day.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
