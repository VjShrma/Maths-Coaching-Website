
export default function Hero() {
  return (
    <section id="hero" className="relative bg-[#0a1f44] overflow-hidden">

      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#c9a84c] opacity-5 rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#c9a84c] opacity-5 rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-24 md:pt-12 w-full">

        <div className="text-white max-w-3xl">

          <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 text-[#c9a84c] text-sm font-semibold px-4 py-2 rounded-full mb-6 tracking-wide">
            <span className="w-2 h-2 bg-[#c9a84c] rounded-full animate-pulse" />
            27+ Years of Teaching Excellence
          </div>

          <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight mb-4">
            Online Maths Tutor for{" "}
            <span className="text-[#c9a84c]">Every Student</span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-light text-blue-200 mb-6">
            Learn with Arun Sharma
          </h2>

          <p className="text-blue-100/80 text-lg leading-relaxed mb-4 max-w-lg">
            Personalised one-to-one online maths tuition for{" "}
            <strong className="text-white">CBSE and ICSE students in Classes 6–10</strong>,
            and students in the <strong className="text-white">US and Canada in Grades 6–12</strong>,
            following their own school curriculum.
          </p>

          <ul className="text-blue-200/70 text-sm mb-10 space-y-2">
            {[
              "One-on-one teaching with personalised attention",
              "Doubts cleared at the end of every class",
              "Regular tests and detailed progress reports",
              "Flexible timings to suit different time zones",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span className="text-[#c9a84c] mt-0.5">✓</span>
                {point}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-white/10">
            {[
              { number: "500+", label: "Students Taught" },
              { number: "100%", label: "Pass Rate" },
              { number: "27+", label: "Years Experience" },
            ].map(({ number, label }) => (
              <div key={label}>
                <div className="text-2xl font-bold text-[#c9a84c]">{number}</div>
                <div className="text-blue-200/60 text-xs uppercase tracking-wider">{label}</div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1200 60" xmlns="http://www.w3.org/2000/svg" className="w-full text-white fill-current">
          <path d="M0,30 C300,60 900,0 1200,30 L1200,60 L0,60 Z" />
        </svg>
      </div>

    </section>
  );
}
