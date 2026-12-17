import { CONTACT, whatsappLink } from "../config/contact";

const faqs = [
  {
    q: "How are classes conducted?",
    a: "All classes are conducted online through live, one-on-one sessions. Students can learn from the comfort of their homes without the need to travel.",
  },
  {
    q: "Are class timings flexible?",
    a: "Yes. Class timings are scheduled around your child's school hours, extracurricular activities and exam schedule. For students in the US and Canada, evening slots are available according to their local time zones.",
  },
   {
    q: "Which classes and curricula do you cover?",
    a: "We offer one-to-one online maths tuition for CBSE and ICSE students in Classes 6 to 10 in India. Students in the US and Canada can enrol for Grades 6 to 12, with lessons following their own school's curriculum.",
  },
  { 
    q: "Can we attend a trial class before enrolling?",
    a: "Yes. A trial class is available to help you and your child experience the teaching approach before making a decision. Contact us to schedule one.",
  },
  {  
     q: "How much do the classes cost?",
     a: "Fees vary depending on the student's grade and learning requirements. Please get in touch to receive the fee details.",
  },
  {  
     q: "Do you offer additional coaching before examinations?",
     a: "Yes. Exam-focused preparation can be arranged based on the student's syllabus, current understanding and examination schedule. Sessions can focus on revision, important concepts, problem-solving practice and clearing last-minute doubts.",
  },   
];

 export default function FAQ() {
    const items = faqs.filter((item) => item.a);

    return (
        <section className="bg-white py-24 px-6 border-t border-gray-100" id="faq">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-12 lg:gap-20 items-start">

                <div className="md:sticky md:top-28">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#0a1f44] leading-tight">
                        Questions parents ask
                    </h2>
                    <p className="mt-5 text-gray-500 text-lg leading-relaxed max-w-sm">
                        Can't find your answer? Call {CONTACT.phoneDisplay}, or{" "}
                       <a
                         href={whatsappLink()}
                         target="_blank"
                         rel="noopener noreferrer" className="text-[#0a1f44] font-semibold underline underline-offset-4 hover:text-[#b8962f]"
            >
              message on WhatsApp
            </a>
            .
          </p>
        </div>

        <div className="border-t border-gray-200">
          {items.map(({ q, a }) => (
            <details key={q} className="group border-b border-gray-200">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-semibold text-[#0a1f44] [&::-webkit-details-marker]:hidden">
                {q}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 mt-1.5 flex-shrink-0 text-[#c9a84c] transition-transform duration-200 group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="pb-6 pr-10 text-gray-600 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>

      </div>
    </section>
    )
 }
