// src/components/OnlineClasses.jsx
import { CONTACT, whatsappLink } from "../config/contact";

// Opens in WhatsApp with these questions already typed in, so the tutor
// gets the details he needs without an enquiry form to check.
const ENQUIRY_MESSAGE = [
  "Hello! I'd like to enquire about online maths classes for my child.",
  "",
  "City and country:",
  "Class or grade:",
  "School board or curriculum:",
].join("\n");

const facts = [
  { label: "Format", value: "Live, one-on-one online classes" },
  // { label: "Timing", value: "Flexible, as per student's convenience. Evening timimgs as per US and Canada time zones." },
  // { label: "Classes", value: "CBSE and ICSE, Class 6 to 10" },
  { label: "US/Canada students", value: "Grades 6 to 12" },
  { label: "Doubts", value: "Cleared at the end of every class" },
  // { label: "Trial class", value: "Available" },
  { label: "Fees", value: "Shared on enquiry" },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1f44]";

export default function OnlineClasses() {
  return (
    <section className="bg-[#0a1f44] py-24 px-6" id="online">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">

        <div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white leading-tight">
            How classes work
          </h2>
          <p className="mt-5 text-blue-100/75 text-lg leading-relaxed max-w-md">
            (For students in the US and Canada) <br />
            Every class is live and online, with one student at a time. 
            Lessons follow your child's own school curriculum, with timings arranged to suit your time zone.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href={whatsappLink(ENQUIRY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className={
                "inline-flex items-center justify-center bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-7 py-4 rounded-xl transition-colors duration-200 " +
                focusRing
              }
            >
              Enquire on WhatsApp
            </a>
            <a
              href={"mailto:" + CONTACT.email}
              className={
                "inline-flex items-center justify-center border-2 border-white/25 hover:border-white/60 text-white font-semibold px-7 py-4 rounded-xl transition-colors duration-200 " +
                focusRing
              }
            >
              Email instead
            </a>
          </div>

          <p className="mt-4 text-blue-200/55 text-sm max-w-md">
            The WhatsApp message opens with a few questions already typed in. Fill them in and send.
            <br />
            <br />
            Still have questions? Visit our <b>FAQ</b> section for more answers.
          </p>
        </div>

        <dl className="border-t border-white/15">
          {facts.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-4 py-5 border-b border-white/15">
              <dt className="text-[#c9a84c] font-semibold">{label}</dt>
              <dd className="text-white/90 leading-relaxed">{value}</dd>
            </div>
          ))}
        </dl>

      </div>
    </section>
  );
}
