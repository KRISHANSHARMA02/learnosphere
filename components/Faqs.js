"use client";

import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "1. What is home tuition on Learnosphere?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Learnosphere helps students and parents explore tutoring options and connect with educators. Students can look for online tutoring and available in-person home tuition based on their class, subject and learning requirements.",
      },
    },
    {
      "@type": "Question",
      name: "2. Does Learnosphere offer online and offline home tuition?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Learnosphere provides online learning options and in-person home tuition options where educators are available. The available format depends on the student's requirements and tutor availability.",
      },
    },
    {
      "@type": "Question",
      name: "3. Can I find home tutors for Classes 1 to 12?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Students can explore tutoring options for Classes 1 to 12. Available educators and subjects may vary depending on the class, location and learning requirements.",
      },
    },
    {
      "@type": "Question",
      name: "4. Which subjects can I find tutors for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Students can explore educators for Mathematics, Science, English, Social Science, Physics, Chemistry, Biology, Accountancy, Economics, Computer Science and other available subjects.",
      },
    },
    {
      "@type": "Question",
      name: "5. Which educational boards does Learnosphere support?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Learnosphere supports tutoring requirements across CBSE, ICSE, ISC and State Boards. The availability of educators depends on the subject and class.",
      },
    },
    {
      "@type": "Question",
      name: "6. How can I find home tuition in my city?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Visit the Learnosphere home tuition city directory, select your city and explore the available city-specific home tuition options.",
      },
    },
    {
      "@type": "Question",
      name: "7. How can I find a home tutor through Learnosphere?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Create a student account, complete your profile and explore educator profiles according to your class, subject and learning preferences. Follow the platform's process to access tutor contact details and connect with an educator.",
      },
    },
    {
      "@type": "Question",
      name: "8. Do I need to register before contacting a tutor?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Students need to complete the registration process before accessing tutor contact details through the Learnosphere platform.",
      },
    },
    {
      "@type": "Question",
      name: "9. Is in-person home tuition available in every city?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In-person home tuition availability depends on the location, subject and availability of educators. Visit the city directory to explore location-specific options.",
      },
    },
    {
      "@type": "Question",
      name: "10. What is one-to-one home tuition?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "One-to-one home tuition is an individual teaching approach where an educator works directly with one student. It allows students to ask questions, discuss difficult topics and receive focused academic attention.",
      },
    },
    {
      "@type": "Question",
      name: "11. Does Learnosphere offer non-academic classes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Along with academic learning, Learnosphere also supports non-academic learning categories. Available classes and educators may vary depending on current offerings and educator availability.",
      },
    },
  ],
};

export const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-4">
      <button
        type="button"
        className="flex items-center justify-between w-full px-5 py-4 bg-white rounded-xl border border-gray-100 shadow-md hover:shadow-lg focus:outline-none text-left transition-all duration-200"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <h3 className="text-[.88em] md:text-lg font-semibold font-Poppins text-gray-900 pr-4">
          {question}
        </h3>
        <span className="shrink-0">
          {isOpen ? (
            <FiMinus className="text-orange-600 text-2xl" />
          ) : (
            <FiPlus className="text-gray-600 text-2xl" />
          )}
        </span>
      </button>
      {isOpen && (
        <p className="mt-2 px-5 py-4 text-gray-800 bg-orange-50/60 border border-orange-100 rounded-xl font-Poppins shadow-sm leading-relaxed">
          {answer}
        </p>
      )}
    </div>
  );
};

const Faqs = () => {
  return (
    <section className="max-w-5xl mx-auto mt-14 mb-16 px-4 md:px-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <h2 className="mb-8 text-2xl md:text-3xl font-bold font-Poppins text-center text-gray-800">
        Frequently Asked Questions About Home Tuition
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
    </section>
  );
};

export default Faqs;
