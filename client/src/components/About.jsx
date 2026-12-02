// src/components/About.jsx
import { TUTOR } from "../config/tutor";

const familiar = [
  "My child understands in class, but it's gone by the exam.",
  "Maths homework turns into an argument every evening.",
  "She says she's just not a maths person.",
  "He studies for hours, but the marks don't show it.",
];

const reasons = [
  {
    title: "Fear comes before the maths does",
    text: "A few bad experiences early on, and a child decides maths isn't for them. Once that belief sets in, even easy questions feel hard.",
  },
  {
    title: "Gaps from earlier classes",
    text: "Maths builds on itself. A shaky idea in Class 7 turns into trouble in Class 9, and extra practice can't fix a missing foundation.",
  },
  {
    title: "Steps learned by heart",
    text: "Memorised steps work until a question is worded differently. A child who knows why a method works can handle questions they haven't seen before.",
  },
  {
    title: "Doubts that never get asked",
    text: "A child who is lost often stays quiet, and the gap keeps growing until the next test shows it.",
  },
];

const method = [
  {
    title: "One student at a time",
    text: "The whole class is about your child, at your child's speed.",
  },
  {
    title: "Start from what your child already knows",
    text: "I find where the understanding stops and rebuild from there, so new chapters have something solid to stand on.",
  },
  {
    title: "Why first, then how",
    text: "I explain the idea before the method, so the method makes sense and is easy to remember.",
  },
  {
    title: "Doubts cleared before we finish",
    text: "Every class ends with your child's questions. Nothing carries over to the next class.",
  },
  {
    title: "Make it enjoyable",
    text: "Most children are afraid of maths at first. When the fear goes and they start to enjoy it, the marks follow.",
  },
];

function Rows({ items }) {
  return (
    <ul className="border-t border-gray-200">
      {items.map(({ title, text }) => (
        <li key={title} className="py-5 border-b border-gray-200">
          <h4 className="font-bold text-[#0a1f44] text-lg">{title}</h4>
          <p className="mt-1.5 text-gray-600 leading-relaxed max-w-xl">{text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function About() {
  return (
    <section id="about" className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.8fr] gap-12 lg:gap-20 items-start">

        <div className="md:sticky md:top-28">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0a1f44] leading-tight">
            Why marks don't come, even when children study
          </h2>

          <div className="mt-8 border-t border-gray-200 pt-6">
            <p className="font-bold text-[#0a1f44] text-lg">{TUTOR.name}</p>
            {TUTOR.qualification && <p className="mt-1 text-gray-600">{TUTOR.qualification}</p>}
            {TUTOR.experienceYears && (
              <p className="mt-1 text-gray-600">{TUTOR.experienceYears} years of teaching maths</p>
            )}
            <p className="mt-3 text-gray-500 text-sm leading-relaxed max-w-xs">
              I teach independently, not as part of a coaching chain, so I can teach each child
              in the way that works for them.
            </p>
          </div>
        </div>

        <div className="space-y-14">
          <div>
            <h3 className="text-xl font-bold text-[#0a1f44] mb-5">Does this sound familiar?</h3>
            <ul className="space-y-3">
              {familiar.map((line) => (
                <li key={line} className="border-l-2 border-[#c9a84c] pl-4 text-gray-700 italic">
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#0a1f44] mb-5">What usually goes wrong</h3>
            <Rows items={reasons} />
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#0a1f44] mb-5">How I teach</h3>
            <Rows items={method} />
          </div>
        </div>

      </div>
    </section>
  );
}
