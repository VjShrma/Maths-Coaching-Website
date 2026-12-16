import { useEffect } from "react";
import Courses from "../components/Courses";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function CoursesPage() {
  useEffect(() => {
    document.title = "CBSE & ICSE Maths Syllabus | Classes 6–10";
  }, []);

  return (
    <main>
      <Courses />
      <div className="border-t border-gray-200">
        <ContactSection />
      </div>
      <Footer />
    </main>
  );
}