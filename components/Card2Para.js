import React from "react";
import Image from "next/image";
import Link from "next/link";
import { IoRemoveOutline } from "react-icons/io5";
import child_6 from "@/public/child_6.svg";
import teacher_1 from "@/public/teacher_1.svg";

const ParaCards = () => {
  return (
    <div className="bg-white py-12 md:py-20 px-4 md:px-16">
      {/* Heading Section */}
      <div className="flex flex-col items-center text-center mb-10">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-Poppins text-gray-800">
          Find Tutors by Subject and Educational Board
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl">
          Looking for help with a particular school subject? Explore available educators according to the student&apos;s class, subject and educational board.
        </p>
        <IoRemoveOutline size={70} className="text-orange-600" />
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card 1 */}
        <div className="flex flex-col justify-center items-center bg-gradient-to-b from-white to-orange-50 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02] p-8 border border-gray-100">
          <Image
            src={child_6}
            alt="Popular Subjects on Learnosphere"
            width={400}
            height={300}
            className="object-contain h-[220px] md:h-[260px] mb-6"
            priority
            quality={100}
          />
          <h3 className="text-xl md:text-2xl font-semibold text-orange-700 mb-4 text-center">
            Popular Subjects
          </h3>
          <p className="text-gray-700 text-center leading-relaxed">
            Explore educators for Mathematics, Science, English, Social Science,
            Physics, Chemistry, Biology, Accountancy, Economics, Computer Science,
            Hindi, and other available school subjects.
          </p>
          <p className="text-gray-700 text-center leading-relaxed mt-3">
            Explore tutoring options according to your academic requirements.
            Educator availability may vary by class, subject and location.
          </p>
        </div>

        {/* Card 2 */}
        <div className="flex flex-col justify-center items-center bg-gradient-to-b from-white to-orange-50 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02] p-8 border border-gray-100">
          <Image
            src={teacher_1}
            alt="Educational Boards on Learnosphere"
            width={400}
            height={300}
            className="object-contain h-[220px] md:h-[260px] mb-6"
            priority
            quality={100}
          />
          <h3 className="text-xl md:text-2xl font-semibold text-orange-700 mb-4 text-center">
            Educational Boards
          </h3>
          <p className="text-gray-700 text-center leading-relaxed">
            Find academic tutoring options across CBSE, ICSE, and State Boards
            with flexible scheduling, one-to-one interaction, and focused
            doubt-clearing sessions tailored to each student&apos;s syllabus.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-5">
            <Link
              href="/CBSE"
              className="px-4 py-2 rounded-lg bg-white border border-orange-300 text-orange-700 font-semibold hover:bg-orange-600 hover:text-white transition"
            >
              CBSE
            </Link>
            <Link
              href="/ICSE-Related"
              className="px-4 py-2 rounded-lg bg-white border border-orange-300 text-orange-700 font-semibold hover:bg-orange-600 hover:text-white transition"
            >
              ICSE
            </Link>
            <Link
              href="/State_Board"
              className="px-4 py-2 rounded-lg bg-white border border-orange-300 text-orange-700 font-semibold hover:bg-orange-600 hover:text-white transition"
            >
              State Boards
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParaCards;
