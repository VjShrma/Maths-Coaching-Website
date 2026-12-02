// src/components/WhyChooseUs.jsx

const reasons = [
  {
    title: "Timings that fit your day",
    text: "Classes are online, so there's no travelling. Timings are set around school, other classes and exams.",
  },
  {
    title: "One student at a time",
    text: "The whole class is about your child, at your child's pace.",
  },
  {
    title: "Doubts cleared in every class",
    text: "Each class ends with your child's questions, so gaps don't pile up.",
  },
  {
    title: "Maths made enjoyable",
    text: "Most children fear maths at first. The aim is for yours to enjoy it, because the marks follow.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0a1f44] leading-tight max-w-2xl">
          How this tuition is different
        </h2>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10">
          {reasons.map(({ title, text }) => (
            <div key={title} className="border-t-2 border-[#c9a84c] pt-5">
              <h3 className="text-xl font-bold text-[#0a1f44] mb-3">{title}</h3>
              <p className="text-gray-600 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
