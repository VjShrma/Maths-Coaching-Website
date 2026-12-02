import { useEffect } from "react";
import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseUs";
import About from "../components/About";
import CoursesTeaser from "../components/CoursesTeaser";
import OnlineClasses from "../components/OnlineClasses";
import FAQ from "../components/FAQ";
import ContactSection from "../components/ContactSection";
import FeedbackForm from "../components/FeedbackForm";
import Footer from "../components/Footer";
 
export default function Home() {
  useEffect(() => {
    document.title = "Online Maths Tutor in Chandigarh | CBSE and ICSE Class 6-10 | One-on-One";
  }, []);

  return (
    <main>
      <Hero />
      <WhyChooseUs />
      <About />
      <CoursesTeaser />
      <OnlineClasses />
      <FAQ />
      <ContactSection />
      <FeedbackForm />
      <Footer />
    </main>
  );
}
 