"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Footer1 from "@/components/Footer1";
import DownloadFormModal from "@/components/DownloadFormModal";
import DynamicFAQSection from "@/components/DynamicFAQSection";

export default function English() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState("");
  const [hasDownloaded, setHasDownloaded] = useState(false);

  useEffect(() => {
    const hasFilledForm = sessionStorage.getItem("hasFilledForm") === "true";
    setHasDownloaded(hasFilledForm);
  }, []);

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
    if (selectedPdf) {
      downloadPdf(selectedPdf);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="p-4 sm:p-6 lg:p-10 flex flex-col font-Poppins justify-center mt-16 w-full overflow-x-hidden">
        <div className="w-full">
          <h1 className="p-4 text-2xl sm:text-3xl md:text-4xl font-bold mt-4 bg-black text-orange-500 shadow-orange-900 shadow-xl w-full rounded-lg text-center">
            CBSE Class 10 English Syllabus
          </h1>
        </div>

        <div className="w-full mt-6 space-y-4 text-gray-800 text-sm sm:text-base leading-relaxed">
          <p>
            The <strong>CBSE Class 10 English syllabus</strong> helps students develop reading comprehension, writing, grammar and literature skills. The subject is not limited to memorising textbook answers. Students are expected to understand passages, express ideas clearly, use correct grammar and explain the meaning of literary texts.
          </p>
          <p>
            This page explains the main areas of <strong>CBSE Class 10 English Language and Literature (Code 184)</strong>. The exact chapter list, question format and marks distribution can change between academic sessions, so students should also check the syllabus prescribed for their examination session.
          </p>
          <p>
            For other subjects and classes, explore the{" "}
            <Link href="/CBSE" className="text-orange-600 font-semibold hover:underline">
              CBSE syllabus for Classes 1 to 12
            </Link>
            .
          </p>
        </div>

        {/* Section 1 */}
        <section className="w-full mt-10 space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              What Does the CBSE Class 10 English Syllabus Include?
            </h2>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              The Class 10 English Language and Literature course is organised around three main learning areas:
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 shadow-sm space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-orange-600">
              1. Reading Comprehension
            </h3>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              The reading section tests how well students understand and interpret unseen passages. Questions may require students to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 text-sm sm:text-base space-y-1">
              <li>Identify the main idea and supporting details.</li>
              <li>Find specific information from a passage.</li>
              <li>Understand words and phrases in context.</li>
              <li>Draw conclusions and make logical inferences.</li>
              <li>Interpret facts, arguments and opinions.</li>
            </ul>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              The best way to improve this skill is to read different types of passages and answer questions based on the information given, rather than relying on guesswork.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 shadow-sm space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-orange-600">
              2. Writing Skills and Grammar
            </h3>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              This section checks whether students can communicate their ideas in a clear, organised and grammatically correct way.
            </p>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              <strong>Writing skills</strong> may include formal letters, analytical paragraphs and other structured writing tasks prescribed by CBSE. Students should understand the purpose, format, tone and word limit of each task.
            </p>
            <p className="font-semibold text-gray-800 text-sm sm:text-base">
              Important grammar areas to practise include:
            </p>
            <ul className="list-disc pl-6 text-gray-700 text-sm sm:text-base space-y-1">
              <li>Tenses</li>
              <li>Modals</li>
              <li>Determiners</li>
              <li>Subject-verb agreement</li>
              <li>Reported speech</li>
              <li>Clauses</li>
              <li>Sentence structure and correct usage</li>
            </ul>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              Grammar questions are often assessed through application. Students should practise editing, gap filling and sentence transformation instead of learning rules without using them.
            </p>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              The exact writing formats and grammar topics should always be checked against the syllabus for the relevant examination session.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 shadow-sm space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-orange-600">
              3. Literature
            </h3>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              The literature section assesses students&apos; understanding of prescribed prose, poetry and other literary texts. It tests more than memory of the story or poem.
            </p>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              Students should be able to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 text-sm sm:text-base space-y-1">
              <li>Explain the central idea and theme of a text.</li>
              <li>Describe characters and their actions.</li>
              <li>Understand the meaning of important lines and extracts.</li>
              <li>Identify the writer&apos;s message or point of view.</li>
              <li>Support answers with relevant details from the text.</li>
              <li>Write clear answers that explain rather than simply retell events.</li>
            </ul>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              The commonly used literature books for English Language and Literature include <strong>First Flight</strong> and <strong>Footprints Without Feet</strong>. However, students should follow the prescribed chapter and poem list for their own examination session. An older textbook list may contain content that is not included in the current examination syllabus.
            </p>
          </div>
        </section>

        {/* Section 2 */}
        <section className="w-full mt-10 space-y-3">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
            How Many Chapters Are There in Class 10 English?
          </h2>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            There is no permanent chapter count that should be used for every academic session. The total depends on the prescribed prose, poems and supplementary reading chapters included in that session&apos;s syllabus.
          </p>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            When checking the Class 10 English chapter list, students should count these separately:
          </p>
          <ul className="list-disc pl-6 text-gray-700 text-sm sm:text-base space-y-1">
            <li>Prose and drama chapters</li>
            <li>Poems</li>
            <li>Supplementary reader chapters</li>
          </ul>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            Use the official prescribed-text list for your examination session before deciding how many chapters you need to prepare. This avoids studying removed or excluded chapters and missing newly prescribed content.
          </p>
        </section>

        {/* Section 3 */}
        <section className="w-full mt-10 space-y-3">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
            What Is the English Grammar Syllabus for Class 10?
          </h2>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            The Class 10 English grammar syllabus focuses on using language accurately in sentences and written responses. Topics commonly studied include tenses, modals, determiners, subject-verb agreement, reported speech and clauses.
          </p>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            Students should practise grammar in context. For example, while studying reported speech, learn how statements, questions and commands change when reported. While practising tenses, focus on selecting the correct tense according to the meaning of the sentence.
          </p>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            Always compare your preparation list with the grammar topics specified in the relevant CBSE session syllabus.
          </p>
        </section>

        {/* Section 4 */}
        <section className="w-full mt-10 space-y-3">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
            Is English Communicative the Same as English Language and Literature?
          </h2>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            No. <strong>English Communicative (Code 101)</strong> and <strong>English Language and Literature (Code 184)</strong> are separate CBSE subject options. They are not two sections of one English syllabus.
          </p>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            This page covers English Language and Literature (Code 184). Students studying English Communicative should follow its separate syllabus because its writing tasks, grammar coverage, literature content and assessment structure are different.
          </p>
        </section>

        {/* Section 5 */}
        <section className="w-full mt-10 space-y-3 bg-orange-50 border border-orange-200 rounded-xl p-5 sm:p-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
            How Should You Prepare for Class 10 English?
          </h2>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            A practical preparation routine should cover all three parts of the subject:
          </p>
          <ul className="list-disc pl-6 text-gray-700 text-sm sm:text-base space-y-1">
            <li>
              <strong>Reading:</strong> Practise unseen passages and answer questions using information from the text.
            </li>
            <li>
              <strong>Writing and grammar:</strong> Revise writing formats, practise grammar questions and check sentence accuracy.
            </li>
            <li>
              <strong>Literature:</strong> Read the prescribed texts, understand their themes and practise short and long answers.
            </li>
          </ul>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            Do not prepare literature only by memorising summaries. Understanding the characters, central ideas and important events makes it easier to answer extract-based and analytical questions.
          </p>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            Before the examination, compare your preparation with the prescribed session-wise syllabus and practise using the relevant sample paper.
          </p>
        </section>
      </div>

      <DynamicFAQSection slug="class-10-english" />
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
