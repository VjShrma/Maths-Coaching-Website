// src/components/Courses.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

const courses = {
  CBSE: [
    {
      cls: "Class 6",
      book: "NCERT Ganita Prakash",
      topics: ["Patterns in mathematics", "Lines and angles", "Number play", "Data handling and presentation", "Prime time", "Perimeter and area", "Fractions", "Playing with constructions", "Symmetry", "The other side of zero"],
    },
    {
      cls: "Class 7",
      book: "NCERT Ganita Prakash, Parts 1 and 2",
      topics: ["Large numbers", "Arithmetic expressions", "Decimals", "Fractions", "Integers", "Algebraic expressions", "Equations", "Lines and angles", "Triangles", "Congruence", "Constructions", "Data handling"],
    },
    {
      cls: "Class 8",
      book: "NCERT Ganita Prakash, Parts 1 and 2",
      topics: ["Squares and cubes", "Powers and exponents", "Quadrilaterals", "Proportional reasoning", "Percentages", "Pythagoras theorem", "Algebra", "Data visualisation", "Area"],
    },
    {
      cls: "Class 9",
      book: "NCERT Ganita Manjari, Part 1",
      topics: ["Coordinates", "Linear polynomials", "Number systems", "Algebraic identities", "Circles", "Perimeter and area", "Probability", "Sequences and progressions"],
    },
    {
      cls: "Class 10",
      book: "NCERT Mathematics",
      topics: ["Real numbers", "Polynomials", "Linear and quadratic equations", "Arithmetic progressions", "Triangles and circles", "Coordinate geometry", "Trigonometry", "Mensuration", "Statistics and probability", "Board exam practice"],
    },
  ],
  ICSE: [
    {
      cls: "Class 6",
      book: "Your school's textbook",
      topics: ["Number system", "Fractions and decimals", "Ratio and proportion", "Basic algebra", "Geometry", "Mensuration", "Data handling"],
    },
    {
      cls: "Class 7",
      book: "Your school's textbook",
      topics: ["Integers and rational numbers", "Algebra", "Ratio and proportion", "Geometry", "Mensuration", "Data handling"],
    },
    {
      cls: "Class 8",
      book: "Your school's textbook",
      topics: ["Rational numbers", "Algebra", "Percentages, profit and loss", "Geometry", "Mensuration", "Statistics"],
    },
    {
      cls: "Class 9",
      book: "CISCE syllabus",
      topics: ["Rational and irrational numbers", "Compound interest", "Expansions and factorisation", "Simultaneous equations", "Indices and logarithms", "Triangles", "Mensuration", "Trigonometry", "Coordinate geometry", "Statistics"],
    },
    {
      cls: "Class 10",
      book: "CISCE syllabus",
      topics: ["GST, banking, shares and dividends", "Linear inequations", "Quadratic equations", "Ratio and proportion", "Matrices", "Progressions", "Coordinate geometry", "Similarity", "Mensuration", "Trigonometry", "Statistics and probability", "Board exam practice"],
    },
  ],
};

const boards = ["CBSE", "ICSE"];

export default function Courses() {
  const [board, setBoard] = useState("CBSE");

  return (
    <section className="bg-gray-50 py-24 px-6" id="courses">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#0a1f44] leading-tight">
                 CBSE & ICSE Maths Tuition – Classes 6 to 10
            </h1>

            <p className="mt-4 text-gray-600 text-lg max-w-lg">
              Explore one-to-one online maths tuition for CBSE and ICSE
              students in Classes 6 to 10, with lessons tailored to your
              child's school syllabus.
            </p>
          </div>

          <div className="inline-flex self-start md:self-auto bg-white border border-gray-200 rounded-xl p-1" role="group" aria-label="Choose board">
            {boards.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBoard(b)}
                aria-pressed={board === b}
                className={
                  "px-8 py-2.5 rounded-lg text-sm font-bold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c] " +
                  (board === b ? "bg-[#0a1f44] text-white" : "text-gray-500 hover:text-[#0a1f44]")
                }
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-gray-300">
          {courses[board].map(({ cls, book, topics }) => (
            <div
              key={cls}
              className="grid grid-cols-1 md:grid-cols-[13rem_1fr_auto] gap-2 md:gap-8 md:items-baseline py-6 border-b border-gray-300"
            >
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#0a1f44]">{cls}</h3>
                <p className="mt-1 text-sm text-gray-500">{book}</p>
              </div>
              <p className="text-gray-600 leading-relaxed">{topics.join(", ")}</p>
              <a
                href="#contact"
                className="text-[#0a1f44] font-semibold underline underline-offset-4 hover:text-[#b8962f]"
              >
                Enquire
              </a>
            </div>
          ))}
        </div>

        <p className="mt-6 text-gray-500 text-sm max-w-xl">
          We also offer online maths tutoring for students in the
          US and Canada in Grades 6 to 12, following their own
          school's curriculum.{" "}
          <Link to="/#online" className="underline underline-offset-4 hover:text-[#b8962f]">
            See how classes work
          </Link>
          .
        </p>

      </div>
    </section>
  );
}