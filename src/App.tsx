/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { CoursesSection } from './components/CoursesSection';
import { CourseModal } from './components/CourseModal';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CourseItem } from './data/courses';

export default function App() {
  const [activeCourseModal, setActiveCourseModal] = useState<CourseItem | null>(null);
  const [enquiryCourseTitle, setEnquiryCourseTitle] = useState<string>('');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToSection = (selector: string, focusForm = false) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      if (focusForm) {
        window.setTimeout(() => {
          nameInputRef.current?.focus({ preventScroll: true });
        }, 450);
      }
    }
  };

  const handleEnquireCourse = (courseTitle: string) => {
    setEnquiryCourseTitle(courseTitle);
    setActiveCourseModal(null);
    scrollToSection('#contact', true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#07112B] text-white">
      <Navbar onJoinClick={() => scrollToSection('#contact', true)} />

      <main className="flex-1">
        <Hero
          onExploreCourses={() => scrollToSection('#courses')}
          onContactClick={() => scrollToSection('#contact', true)}
        />

        <AboutSection />

        <CoursesSection
          onSelectCourse={(course) => setActiveCourseModal(course)}
          onEnquireCourse={handleEnquireCourse}
        />

        <WhyChooseUsSection onJoinClick={() => scrollToSection('#contact', true)} />

        <ContactSection
          selectedCourseTitle={enquiryCourseTitle}
          onCourseTitleChange={setEnquiryCourseTitle}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer onSelectCourse={(course) => setActiveCourseModal(course)} />

      <CourseModal
        course={activeCourseModal}
        onClose={() => setActiveCourseModal(null)}
        onApplyCourse={handleEnquireCourse}
      />
    </div>
  );
}
