import { useEffect } from "react";
import Courses from "../components/Courses";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function CoursesPage() {
  useEffect(() => {
    document.title = "Class-wise Syllabus | CBSE and ICSE Maths, Class 6 to 10";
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