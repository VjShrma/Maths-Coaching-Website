import { Link } from "react-router-dom";

export default function CoursesTeaser() {
  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#0a1f44] leading-tight">
            CBSE and ICSE, Class 6 to 10
          </h2>
          <p className="mt-3 text-gray-600 text-lg max-w-xl">
            See what is covered in each class, board by board.
          </p>
        </div>
        <Link
          to="/courses"
          className="inline-flex items-center justify-center self-start md:self-auto bg-[#0a1f44] hover:bg-[#112559] text-white font-bold px-8 py-4 rounded-xl transition-colors duration-200"
        >
          Check class-wise syllabus
        </Link>
      </div>
    </section>
  );
}