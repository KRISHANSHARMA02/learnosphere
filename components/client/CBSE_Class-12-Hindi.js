"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Footer1 from "@/components/Footer1";
import { FaBook } from "react-icons/fa";
import DownloadFormModal from "@/components/DownloadFormModal";
import { MdDownload } from "react-icons/md";
import { FiPlus, FiMinus } from "react-icons/fi";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "1. What are the two Hindi courses available in CBSE Class 12?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "CBSE offers Hindi Core and Hindi Elective at the senior-secondary level. Their subject codes are 302 and 002, respectively, in the curriculum referenced in this guide. Students should confirm the applicable details for their academic session.",
      },
    },
    {
      "@type": "Question",
      name: "2. What is the difference between Hindi Core and Hindi Elective?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Hindi Core focuses on language proficiency, practical communication, comprehension and literary understanding. Hindi Elective gives greater emphasis to literary appreciation, creative expression, cultural understanding and the analysis of different literary forms.",
      },
    },
    {
      "@type": "Question",
      name: "3. How many chapters are there in Class 12 Hindi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The number of prescribed chapters depends on the Hindi course and academic session. Students should check the latest chapter-wise syllabus for Hindi Core or Hindi Elective instead of relying on a fixed chapter count.",
      },
    },
    {
      "@type": "Question",
      name: "4. Where can I find the Class 12 Hindi chapter-wise syllabus?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Check the official CBSE syllabus for your academic session and identify the prescribed textbooks and chapters. You can also use the relevant year-wise syllabus resource to review the chapter list and any changes.",
      },
    },
    {
      "@type": "Question",
      name: "5. What is included in the Class 12 Hindi grammar syllabus?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The language and writing requirements depend on the prescribed course and academic session. Students should refer to the official syllabus rather than assume that every commonly taught Hindi grammar topic is included in the board examination.",
      },
    },
    {
      "@type": "Question",
      name: "6. Are Hindi Core and Hindi Elective textbooks the same?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The two courses have separate prescribed curricula and study material. Students should use the textbooks and chapter lists applicable to their registered Hindi course.",
      },
    },
    {
      "@type": "Question",
      name: "7. Does the Class 12 Hindi syllabus change every year?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "CBSE may revise the curriculum, prescribed chapters, assessment requirements or examination details between academic sessions. Students should check the syllabus issued for their current session instead of using an old PDF.",
      },
    },
  ],
};

export const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-6">
      <button
        className="flex items-center justify-between w-full px-4 py-3 bg-white rounded-lg shadow-md hover:shadow-lg focus:outline-none text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-[.8em] md:text-lg font-semibold font-Poppins">
          {question}
        </span>
        <span>
          {isOpen ? (
            <FiMinus className="text-gray-600 text-2xl" />
          ) : (
            <FiPlus className="text-gray-600 text-2xl" />
          )}
        </span>
      </button>
      {isOpen && (
        <p className="mt-2 px-4 py-3 text-gray-900 bg-gray-100 rounded-lg font-Poppins shadow-md">
          {answer}
        </p>
      )}
    </div>
  );
};

export default function Hindi12() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState("");
  const [hasDownloaded, setHasDownloaded] = useState(false);

  useEffect(() => {
    const hasFilledForm = sessionStorage.getItem("hasFilledForm") === "true";
    setHasDownloaded(hasFilledForm);
  }, []);

  const handleDownloadClick = async (pdfUrl) => {
    setSelectedPdf(pdfUrl);
    if (!hasDownloaded) {
      setIsModalOpen(true);
    } else {
      await downloadPdf(pdfUrl);
    }
  };

  const downloadPdf = async (url) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = url.split("/").pop();
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  const handleFormSubmit = () => {
    setIsModalOpen(false);
    setHasDownloaded(true);
    sessionStorage.setItem("hasFilledForm", "true");
    downloadPdf(selectedPdf);
  };

  return (
    <div>
      <Navbar />
      <div className="p-0 md:p-12 flex flex-col font-Poppins justify-center mt-12">
        <div>
          <h1 className="p-4 text-2xl md:text-4xl mt-10 font-extrabold bg-black text-orange-500 shadow-orange-900 shadow-2xl w-full md:w-[65%] rounded-lg text-center m-auto">
            CBSE Class 12 Hindi Syllabus: Core, Elective and Preparation Guide
          </h1>
        </div>

        {/* Intro + Subject Code Table */}
        <div className="flex flex-col md:flex-row w-full gap-6 mt-6">
          <div className="w-full md:w-1/2 text-center md:text-start pt-4">
            <p className="text-start p-4">
              Hindi is an important language subject at the senior-secondary
              level. In Class 12, students study literature, develop reading and
              writing skills, and learn to express their ideas clearly. However,
              the exact syllabus depends on the Hindi course selected by the
              student and the academic session.
            </p>
            <p className="text-start px-4 pb-4">
              CBSE offers two Hindi courses at the senior-secondary level:
              Hindi Core and Hindi Elective. Each has its own curriculum,
              learning objectives and prescribed study material.
            </p>
            <p className="text-start px-4 pb-4">
              This guide explains the two courses, the general areas students
              study, how to understand the chapter-wise syllabus and how to
              prepare effectively for the Class 12 Hindi examination. It also
              helps students find the syllabus applicable to their academic
              year.
            </p>
          </div>

          <div className="pt-8 px-4 md:px-0 overflow-x-auto w-full md:w-1/2">
            <h2 className="text-2xl md:text-3xl font-bold text-orange-500 mb-4 text-center md:text-start">
              CBSE Class 12 Hindi Syllabus: An Overview
            </h2>
            <p className="text-[1em] md:text-[1.05em] mb-4">
              Before preparing for Hindi, students should identify which course
              they have selected. Hindi Core and Hindi Elective are separate
              courses, so their prescribed textbooks and syllabus details should
              not be treated as interchangeable.
            </p>
            <table className="min-w-full border-collapse font-Poppins border border-gray-600">
              <thead>
                <tr className="bg-orange-500">
                  <th className="border border-gray-600 px-4 py-2 text-left">
                    Course
                  </th>
                  <th className="border border-gray-600 px-4 py-2 text-left">
                    Subject code
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-500 px-4 py-2">
                    Hindi Core
                  </td>
                  <td className="border border-gray-500 px-4 py-2">302</td>
                </tr>
                <tr>
                  <td className="border border-gray-500 px-4 py-2">
                    Hindi Elective
                  </td>
                  <td className="border border-gray-500 px-4 py-2">002</td>
                </tr>
              </tbody>
            </table>
            <p className="text-gray-700 text-[.95em] mt-4">
              These are the subject codes listed in the CBSE senior-secondary
              curriculum. Students should confirm their registered course and
              subject code through their school records and the curriculum
              applicable to their academic session.
            </p>
          </div>
        </div>

        {/* Overview Skills Card */}
        <div className="mt-10 px-4 md:px-20">
          <div className="p-6 border-2 border-gray-200 rounded-xl shadow-lg shadow-orange-200">
            <p className="text-[1em] md:text-[1.05em] mb-4 font-semibold">
              The Class 12 Hindi curriculum focuses on developing several
              language and literary skills, including:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-[.95em]">
              <li>
                <span className="font-semibold">Reading comprehension:</span>{" "}
                Understanding passages, identifying central ideas and
                interpreting information.
              </li>
              <li>
                <span className="font-semibold">Literary understanding:</span>{" "}
                Reading prescribed prose and poetry and understanding their
                themes, ideas and expressions.
              </li>
              <li>
                <span className="font-semibold">Written expression:</span>{" "}
                Organising thoughts and communicating them clearly through the
                writing tasks prescribed in the course.
              </li>
              <li>
                <span className="font-semibold">Language proficiency:</span>{" "}
                Improving vocabulary, sentence construction and the appropriate
                use of Hindi.
              </li>
              <li>
                <span className="font-semibold">Critical thinking:</span>{" "}
                Understanding the meaning of a text, analysing ideas and
                presenting independent responses.
              </li>
            </ul>
            <p className="text-gray-700 text-[.95em]">
              The exact chapters, prescribed books, assessment structure and
              examination requirements should always be checked in the relevant
              academic-year syllabus.
            </p>
          </div>
        </div>

        {/* Hindi Core vs Hindi Elective */}
        <div className="mt-12 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-bold text-orange-500 mb-4 text-center md:text-start">
            Hindi Core and Hindi Elective: What Is the Difference?
          </h2>
          <p className="text-[1em] md:text-[1.05em] mb-2">
            Students often search for the Hindi Core syllabus and Hindi Elective
            syllabus separately because the two courses have different learning
            objectives.
          </p>
          <p className="text-[1em] md:text-[1.05em] mb-6">
            Although both courses develop Hindi language skills, their emphasis
            is not identical.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="p-6 border-2 border-gray-200 rounded-xl shadow-lg shadow-orange-200">
              <h3 className="font-bold text-orange-500 text-lg mb-2">
                1. Hindi Core (Subject Code 302)
              </h3>
              <p className="text-[.95em] mb-3">
                Hindi Core focuses on developing effective language skills along
                with an understanding of Hindi literature.
              </p>
              <p className="font-semibold text-[.95em] mb-2">
                Students work on:
              </p>
              <ul className="list-disc list-inside space-y-1 mb-3 text-[.95em]">
                <li>
                  Understanding written passages and interpreting information.
                </li>
                <li>Developing clear and effective written expression.</li>
                <li>Reading and understanding prescribed literary texts.</li>
                <li>Using Hindi in different communication situations.</li>
                <li>
                  Developing the ability to analyse ideas and express
                  independent opinions.
                </li>
                <li>
                  Understanding the practical use of Hindi in academic and
                  everyday contexts.
                </li>
              </ul>
              <p className="text-gray-700 text-[.95em]">
                This course is designed to strengthen language proficiency while
                helping students engage with literature and different forms of
                communication.
              </p>
            </div>

            <div className="p-6 border-2 border-gray-200 rounded-xl shadow-lg shadow-orange-200">
              <h3 className="font-bold text-orange-500 text-lg mb-2">
                2. Hindi Elective (Subject Code 002)
              </h3>
              <p className="text-[.95em] mb-3">
                Hindi Elective places a stronger emphasis on literary, creative
                and cultural understanding alongside language development.
              </p>
              <p className="font-semibold text-[.95em] mb-2">
                Students develop skills such as:
              </p>
              <ul className="list-disc list-inside space-y-1 mb-3 text-[.95em]">
                <li>Understanding different forms of Hindi literature.</li>
                <li>
                  Appreciating poetry, stories, essays and other literary forms.
                </li>
                <li>Analysing the ideas and writing styles of authors.</li>
                <li>
                  Expressing original thoughts through writing and speaking.
                </li>
                <li>
                  Understanding the relationship between literature, society and
                  culture.
                </li>
                <li>
                  Developing a critical and creative approach to reading.
                </li>
              </ul>
              <p className="text-gray-700 text-[.95em]">
                The course encourages students to engage more deeply with Hindi
                literature and develop their ability to discuss and interpret
                literary ideas.
              </p>
            </div>
          </div>

          <div className="p-4 border-l-4 border-orange-500 bg-orange-50 rounded-r-xl">
            <p className="text-[.95em] text-gray-800">
              <span className="font-bold">Important:</span> Students should
              follow the course registered with their school. The textbooks and
              chapter lists for Hindi Core and Hindi Elective are not
              interchangeable.
            </p>
          </div>
        </div>

        {/* Chapter-Wise Syllabus */}
        <div className="mt-12 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-bold text-orange-500 mb-4 text-center md:text-start">
            Class 12 Hindi Syllabus Chapter-Wise: How to Find the Correct Chapter
            List
          </h2>
          <p className="text-[1em] md:text-[1.05em] mb-3">
            One of the common questions students ask is how many chapters are
            included in the Class 12 Hindi syllabus and which chapters they need
            to prepare.
          </p>
          <p className="text-[1em] md:text-[1.05em] mb-6">
            There is no single chapter count that should be applied to every
            Class 12 Hindi student. The prescribed books and chapter lists
            depend on whether the student has selected Hindi Core or Hindi
            Elective and which academic session they are following.
          </p>

          <div className="p-6 border-2 border-gray-200 rounded-xl shadow-lg shadow-orange-200">
            <p className="font-semibold text-[1em] mb-3">
              To find the correct chapter-wise syllabus, follow these steps:
            </p>
            <ol className="list-decimal list-inside space-y-2 mb-4 text-[.95em]">
              <li>
                <span className="font-semibold">
                  Identify your Hindi course:
                </span>{" "}
                Confirm whether you are studying Hindi Core or Hindi Elective.
              </li>
              <li>
                <span className="font-semibold">
                  Check your academic session:
                </span>{" "}
                Select the syllabus that applies to your current Class 12
                session.
              </li>
              <li>
                <span className="font-semibold">
                  Review the prescribed textbooks:
                </span>{" "}
                Match the books and sections mentioned in the official syllabus
                with the books used at your school.
              </li>
              <li>
                <span className="font-semibold">
                  Check the included chapters:
                </span>{" "}
                Make a list of the prescribed prose, poetry and other literary
                selections.
              </li>
              <li>
                <span className="font-semibold">
                  Verify exclusions and changes:
                </span>{" "}
                Do not assume that every chapter in an NCERT textbook is
                necessarily included in the board examination syllabus.
              </li>
              <li>
                <span className="font-semibold">Save the latest syllabus:</span>{" "}
                Keep a copy for revision and use it to track your preparation.
              </li>
            </ol>
            <p className="text-[.95em] mb-2">
              Students can explore the{" "}
              <Link
                href="/CBSE_Syllabus"
                className="text-orange-600 font-semibold underline hover:text-orange-700"
              >
                CBSE syllabus by class and subject
              </Link>{" "}
              to find relevant curriculum resources.
            </p>
            <p className="text-gray-700 text-[.95em]">
              For exact chapter names, deleted topics and annual syllabus
              changes, always use the page for the relevant academic session
              rather than relying on an older chapter list.
            </p>
          </div>
        </div>

        {/* Preserved Aroh & Vitan PDF Download Cards */}
        <div className="flex flex-wrap gap-8 mb-10 md:mb-0 px-7 md:px-20 mt-8">
          <div className="flex flex-col gap-4 w-[300px] md:w-[500px] p-6 border-2 border-gray-200 rounded-xl shadow-2xl shadow-orange-200">
            <p className="font-bold text-black flex items-center gap-1 text-[1.1em]">
              <FaBook className="text-orange-500" size={20} />
              Aroh Part -II
            </p>
            <p className="font-bold ml-6">[ काव्य भाग]</p>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-1/आत्म-परिचय, एक गीत.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 1 :</span>
              आत्म-परिचय, एक गीत
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-1/पतंग.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 2 :</span>पतंग
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-1/कविता के बहाने, बात सीधी थी पर.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 3 :</span>कविता
              के बहाने, बात सीधी थी पर
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-1/कैमरे में बंद अपाहिज.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 4 :</span>कैमरे
              में बंद अपाहिज
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-1/उषा.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 5 :</span>उषा
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-1/बादल राग.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 6 :</span>बादल
              राग
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-1/कवितावली (उत्तर कांड से), लक्ष्मण-मूच्छ और राम का विलाप.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 7 :</span>{" "}
              कवितावली (उत्तर कांड से), लक्ष्मण-मूच्छ और राम का विलाप
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-1/रुबाइयाँ, गज़ल.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 8 :</span>
              रुबाइयाँ, गज़ल
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-1/छोटा मेरा खेत, बगुलों के पंख.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 9 :</span>छोटा
              मेरा खेत, बगुलों के पंख
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <p className="font-bold ml-6">[गद्य भाग]</p>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-1/भक्तिन.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 10 :</span>भक्तिन
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-1/बाजार दर्शन.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 11 :</span>बाजार
              दर्शन
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-1/काले मेघा पानी दे.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 12 :</span>काले
              मेघा पानी दे
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-1/पहलवान की ढोलक.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 13 :</span>{" "}
              पहलवान की ढोलक
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-1/शिरीष के फूल.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 14 :</span>शिरीष
              के फूल
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-1/श्रम-विभाजन और जाति-प्रथा, मेरी कल्पना का आदर्श समाज<.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 15:</span>
              श्रम-विभाजन और जाति-प्रथा, मेरी कल्पना का आदर्श समाज
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
          </div>

          <div className="flex flex-col gap-4 w-[300px] md:w-[500px] p-6 border-2 border-gray-200 rounded-xl shadow-2xl shadow-orange-200 h-fit">
            <p className="font-bold text-black flex items-center gap-1 text-[1.1em]">
              <FaBook className="text-orange-500" size={20} />
              Vitan Part -II
            </p>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-2/सिल्वर वैडिंग.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 1 :</span>सिल्वर
              वैडिंग
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-2/जूझ.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 2 :</span>जूझ
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
            <a
              className="text-[.9em] flex gap-2 hover:underline cursor-pointer"
              onClick={() =>
                handleDownloadClick(
                  "https://learnosphere.in/public_pdf/Class-12 Hindi/Part-2/अतीत में दबे पाँव.pdf"
                )
              }
            >
              <span className="font-bold text-[1em]">Chapter - 3 :</span>अतीत
              में दबे पाँव
              <MdDownload
                className="text-orange-600 transition-all ease-in-out hover:scale-110 duration-300"
                size={22}
              />
            </a>
          </div>
        </div>

        {/* Grammar Syllabus */}
        <div className="mt-12 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-bold text-orange-500 mb-4 text-center md:text-start">
            Class 12 Hindi Grammar Syllabus: What Should Students Check?
          </h2>
          <p className="text-[1em] md:text-[1.05em] mb-3">
            Students frequently look for the Class 12 Hindi grammar syllabus to
            understand which language-related topics they need to study.
          </p>
          <p className="text-[1em] md:text-[1.05em] mb-6">
            However, using a general grammar list without checking the
            prescribed course can create confusion. Hindi Core and Hindi
            Elective have separate curricula, and students should follow the
            language, writing and other components specified for their course.
          </p>
          <div className="p-6 border-2 border-gray-200 rounded-xl shadow-lg shadow-orange-200">
            <p className="font-semibold text-[1em] mb-3">
              Before preparing a grammar or language-related topic, check the
              following:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-[.95em]">
              <li>
                <span className="font-semibold">Course requirements:</span>{" "}
                Confirm whether the topic is included in your Hindi Core or
                Hindi Elective curriculum.
              </li>
              <li>
                <span className="font-semibold">Prescribed syllabus:</span>{" "}
                Check the exact topics and learning requirements mentioned by
                CBSE for your academic year.
              </li>
              <li>
                <span className="font-semibold">Writing skills:</span> Review
                the prescribed writing formats and practise expressing ideas in
                a clear and organised manner.
              </li>
              <li>
                <span className="font-semibold">Textbook content:</span>{" "}
                Understand the language and literary concepts covered in your
                prescribed books.
              </li>
              <li>
                <span className="font-semibold">Sample questions:</span> Use
                relevant questions to understand how language skills are
                assessed.
              </li>
            </ul>
            <p className="text-gray-700 text-[.95em]">
              Do not assume that every commonly taught topic, such as Sandhi,
              Samas, sentence correction or Muhavare, automatically forms part
              of your Class 12 board examination syllabus. Verify the prescribed
              topics before including them in your revision plan.
            </p>
          </div>
        </div>

        {/* How to Prepare */}
        <div className="mt-12 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-bold text-orange-500 mb-4 text-center md:text-start">
            How to Prepare for CBSE Class 12 Hindi
          </h2>
          <p className="text-[1em] md:text-[1.05em] mb-2">
            A good preparation strategy should include reading, understanding,
            writing practice and regular revision. Simply memorising chapter
            summaries may not help you develop the skills needed to answer
            different types of questions.
          </p>
          <p className="text-[1em] md:text-[1.05em] mb-6">
            Follow these practical steps to organise your preparation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            <div className="p-6 border-2 border-gray-200 rounded-xl shadow-lg shadow-orange-200">
              <h3 className="font-bold text-orange-500 text-lg mb-2">
                Step 1: Start With the Latest Syllabus
              </h3>
              <p className="text-[.95em] mb-2">
                Before beginning revision, identify the chapters and learning
                areas prescribed for your course.
              </p>
              <ul className="list-disc list-inside space-y-1 mb-2 text-[.95em]">
                <li>Download the correct academic-year syllabus.</li>
                <li>Check the prescribed textbooks.</li>
                <li>Mark the chapters and topics you need to cover.</li>
                <li>Identify any syllabus changes or excluded portions.</li>
              </ul>
              <p className="text-gray-700 text-[.95em]">
                This prevents you from spending time on material that is not
                part of your current syllabus.
              </p>
            </div>

            <div className="p-6 border-2 border-gray-200 rounded-xl shadow-lg shadow-orange-200">
              <h3 className="font-bold text-orange-500 text-lg mb-2">
                Step 2: Understand the Literature Chapters
              </h3>
              <p className="text-[.95em] mb-2">
                Read each prescribed chapter carefully instead of depending
                entirely on summaries.
              </p>
              <p className="text-[.95em] mb-2 font-semibold">
                While studying a prose chapter or poem, make notes about:
              </p>
              <ul className="list-disc list-inside space-y-1 mb-2 text-[.95em]">
                <li>The central idea or theme.</li>
                <li>
                  Important characters, situations or events, where relevant.
                </li>
                <li>The author&apos;s or poet&apos;s perspective.</li>
                <li>Important expressions and literary features.</li>
                <li>The meaning and context of important passages.</li>
              </ul>
              <p className="text-gray-700 text-[.95em]">
                These notes can help you revise the text and organise your
                answers more effectively.
              </p>
            </div>

            <div className="p-6 border-2 border-gray-200 rounded-xl shadow-lg shadow-orange-200">
              <h3 className="font-bold text-orange-500 text-lg mb-2">
                Step 3: Practise Reading and Writing Skills
              </h3>
              <p className="text-[.95em] mb-2">
                Reading and writing should be a regular part of your study
                routine.
              </p>
              <p className="text-[.95em] mb-2 font-semibold">
                Try the following activities:
              </p>
              <ul className="list-disc list-inside space-y-1 mb-2 text-[.95em]">
                <li>Read Hindi passages and identify their main ideas.</li>
                <li>Practise answering comprehension-based questions.</li>
                <li>Work on the writing tasks prescribed in your syllabus.</li>
                <li>Organise answers into clear and relevant points.</li>
                <li>Review spelling, sentence formation and presentation.</li>
              </ul>
              <p className="text-gray-700 text-[.95em]">
                Do not wait until the final weeks before the examination to
                start writing practice.
              </p>
            </div>

            <div className="p-6 border-2 border-gray-200 rounded-xl shadow-lg shadow-orange-200">
              <h3 className="font-bold text-orange-500 text-lg mb-2">
                Step 4: Make Short Revision Notes
              </h3>
              <p className="text-[.95em] mb-2">
                Preparing short notes makes it easier to revise a large amount of
                information.
              </p>
              <p className="text-[.95em] mb-2 font-semibold">
                You can create separate notes for:
              </p>
              <ul className="list-disc list-inside space-y-1 mb-2 text-[.95em]">
                <li>Important ideas from prose chapters.</li>
                <li>Themes and interpretations of poems.</li>
                <li>Important authors and literary works.</li>
                <li>Language and writing concepts.</li>
                <li>Questions that you find difficult.</li>
              </ul>
              <p className="text-gray-700 text-[.95em]">
                Keep your notes organised according to the prescribed syllabus so
                that you can find information quickly.
              </p>
            </div>

            <div className="p-6 border-2 border-gray-200 rounded-xl shadow-lg shadow-orange-200">
              <h3 className="font-bold text-orange-500 text-lg mb-2">
                Step 5: Practise Sample Papers and Questions
              </h3>
              <p className="text-[.95em] mb-2">
                Practice helps students understand how to apply what they have
                studied.
              </p>
              <p className="text-[.95em] mb-2 font-semibold">
                When solving a sample paper:
              </p>
              <ol className="list-decimal list-inside space-y-1 mb-2 text-[.95em]">
                <li>Read all instructions carefully.</li>
                <li>Attempt questions within the prescribed time.</li>
                <li>Write answers in a clear and organised manner.</li>
                <li>Check your answers after completing the paper.</li>
                <li>
                  Identify mistakes and revise the topics where you need
                  improvement.
                </li>
              </ol>
              <p className="text-gray-700 text-[.95em]">
                You can explore{" "}
                <Link
                  href="/CBSE"
                  className="text-orange-600 font-semibold underline hover:text-orange-700"
                >
                  CBSE study resources on Learnosphere
                </Link>{" "}
                for available syllabus information, practice material,
                previous-year questions and other learning resources.
              </p>
            </div>

            <div className="p-6 border-2 border-gray-200 rounded-xl shadow-lg shadow-orange-200">
              <h3 className="font-bold text-orange-500 text-lg mb-2">
                Step 6: Track Your Progress
              </h3>
              <p className="text-[.95em] mb-3">
                Make a simple progress tracker to keep your preparation
                organised.
              </p>
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse font-Poppins border border-gray-600 text-[.85em]">
                  <thead>
                    <tr className="bg-orange-500">
                      <th className="border border-gray-600 px-3 py-2 text-left">
                        Preparation activity
                      </th>
                      <th className="border border-gray-600 px-3 py-2 text-left">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-500 px-3 py-2">
                        Latest syllabus reviewed
                      </td>
                      <td className="border border-gray-500 px-3 py-2">
                        Not started / Completed
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-500 px-3 py-2">
                        Prescribed chapters covered
                      </td>
                      <td className="border border-gray-500 px-3 py-2">
                        Not started / In progress / Completed
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-500 px-3 py-2">
                        Writing practice
                      </td>
                      <td className="border border-gray-500 px-3 py-2">
                        Not started / In progress / Completed
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-500 px-3 py-2">
                        Important topics revised
                      </td>
                      <td className="border border-gray-500 px-3 py-2">
                        Not started / In progress / Completed
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-500 px-3 py-2">
                        Practice papers attempted
                      </td>
                      <td className="border border-gray-500 px-3 py-2">
                        Not started / In progress / Completed
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-500 px-3 py-2">
                        Mistakes reviewed
                      </td>
                      <td className="border border-gray-500 px-3 py-2">
                        Not started / In progress / Completed
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-gray-700 text-[.95em] mt-3">
                Review the tracker regularly and give more time to the areas
                where you are facing difficulty.
              </p>
            </div>
          </div>
        </div>

        {/* Common Mistakes */}
        <div className="mt-12 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-bold text-orange-500 mb-4 text-center md:text-start">
            Common Mistakes to Avoid While Preparing for Class 12 Hindi
          </h2>
          <p className="text-[1em] md:text-[1.05em] mb-6">
            Students sometimes lose preparation time because they follow outdated
            information or focus on memorising answers instead of understanding
            the subject.
          </p>
          <div className="p-6 border-2 border-gray-200 rounded-xl shadow-lg shadow-orange-200">
            <p className="font-semibold text-[1em] mb-3">
              Avoid these mistakes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-[.95em]">
              <li>
                <span className="font-semibold">Using an old syllabus:</span>{" "}
                Always check the academic session before downloading a syllabus.
              </li>
              <li>
                <span className="font-semibold">
                  Following the wrong Hindi course:
                </span>{" "}
                Make sure your study material matches Hindi Core or Hindi
                Elective.
              </li>
              <li>
                <span className="font-semibold">
                  Preparing every textbook chapter without checking the
                  syllabus:
                </span>{" "}
                Follow the prescribed chapter list.
              </li>
              <li>
                <span className="font-semibold">
                  Memorising answers without understanding:
                </span>{" "}
                Learn the context and main idea so you can write relevant
                answers.
              </li>
              <li>
                <span className="font-semibold">
                  Ignoring writing practice:
                </span>{" "}
                Regular practice helps improve clarity and answer presentation.
              </li>
              <li>
                <span className="font-semibold">
                  Leaving revision until the end:
                </span>{" "}
                Revise completed chapters at regular intervals.
              </li>
              <li>
                <span className="font-semibold">Ignoring feedback:</span> Review
                mistakes from practice questions and work on the topics that
                need improvement.
              </li>
            </ul>
          </div>
        </div>

        {/* Final Preparation Advice */}
        <div className="mt-12 px-4 md:px-20">
          <div className="p-6 border-2 border-gray-200 rounded-xl shadow-lg shadow-orange-200">
            <h2 className="text-2xl md:text-3xl font-bold text-orange-500 mb-4 text-center md:text-start">
              Final Preparation Advice
            </h2>
            <p className="text-[1em] md:text-[1.05em] mb-3">
              The Class 12 Hindi syllabus is not just a list of chapters to
              memorise. It helps students develop reading comprehension,
              literary understanding, written expression and effective
              communication.
            </p>
            <p className="text-[1em] md:text-[1.05em] mb-3">
              Start by identifying your Hindi course, follow the syllabus for
              your academic year and organise your preparation around the
              prescribed topics. Use regular reading, writing practice and
              revision to improve your understanding.
            </p>
            <p className="text-[1em] md:text-[1.05em]">
              Most importantly, check the latest CBSE curriculum before relying
              on chapter lists, grammar topics or examination details. This will
              help you prepare with the correct study material and avoid
              confusion caused by outdated information.
            </p>
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="max-w-5xl mx-auto mt-14 px-4 md:px-0">
        <h2 className="mb-8 text-[1.2em] md:text-3xl font-semibold font-Poppins text-center text-gray-800">
          Frequently Asked Questions About the CBSE Class 12 Hindi Syllabus
        </h2>
        <div>
          {faqSchema.mainEntity.map((item, index) => (
            <FaqItem
              key={index}
              question={item.name}
              answer={item.acceptedAnswer.text}
            />
          ))}
        </div>
      </div>

      <Footer1 />
      <Footer />
      <DownloadFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}
