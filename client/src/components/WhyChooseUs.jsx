
const reasons = [
  {
    title: "Timings that fit your day",
    text: "Online maths classes mean no travelling. Lessons are scheduled around school, exams and different time zones.",
  },
  {
    title: "One student at a time",
    text: "Every one-to-one maths lesson focuses entirely on your child, their learning pace and areas where they need support.",
  },
  {
    title: "Doubts cleared in every class",
    text: "Each class includes time for questions, so your child can understand difficult concepts instead of carrying doubts forward.",
  },
  {
    title: "Maths made enjoyable",
    text: "The aim is to make maths easier to understand, build confidence and help students approach problems without fear.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0a1f44] leading-tight max-w-2xl">
          A better way to learn maths, one student at a time
        </h2>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10">
          {reasons.map(({ title, text }) => (
            <div key={title} className="border-t-2 border-[#c9a84c] pt-5">
              <h3 className="text-xl font-bold text-[#0a1f44] mb-3">
                {title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
