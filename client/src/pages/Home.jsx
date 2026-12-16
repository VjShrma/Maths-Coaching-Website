import { useEffect } from "react";
import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseUs";
import About from "../components/About";
import CoursesTeaser from "../components/CoursesTeaser";
import OnlineClasses from "../components/OnlineClasses";
import FAQ from "../components/FAQ";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
 
export default function Home() {
  
useEffect(() => {
  const pageTitle = "Online Maths Tutor | CBSE & ICSE, US & Canada";

  const pageDescription =
    "One-to-one online maths tutoring for CBSE and ICSE students in Classes 6–10, and students in the US and Canada in Grades 6–12.";

  document.title = pageTitle;

  const setMeta = (attribute, key, content) => {
    let element = document.head.querySelector(
      `meta[${attribute}="${key}"]`
    );

    if (!element) {
      element = document.createElement("meta");
      element.setAttribute(attribute, key);
      document.head.appendChild(element);
    }

    element.setAttribute("content", content);
  };

  setMeta("name", "description", pageDescription);
  setMeta("property", "og:title", pageTitle);
  setMeta("property", "og:description", pageDescription);
  setMeta("property", "og:url", "https://www.mathswitharun.com/");
  setMeta("name", "twitter:title", pageTitle);
  setMeta("name", "twitter:description", pageDescription);

  let canonical = document.querySelector('link[rel="canonical"]');

  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }

  canonical.setAttribute(
    "href",
    "https://www.mathswitharun.com/"
  );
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
      <Footer />
    </main>
  );
}
 