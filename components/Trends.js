"use client"
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const firstRowCards = [
  {
    title: "Different Learning Formats",
    description:
      "Explore online tutoring and available in-person home tuition options according to your location and preferences.",
  },
  {
    title: "One-to-One Learning",
    description:
      "Explore individual tutoring options that allow students to discuss their questions and learning requirements directly with an educator.",
  },
  {
    title: "Multiple Classes and Subjects",
    description:
      "Find academic tutoring options for Classes 1 to 12 across a range of school subjects and educational boards.",
  },
];

const secondRowCards = [
  {
    title: "Educator Profiles",
    description:
      "Explore available educator information, including subjects and relevant teaching details, before deciding whom to contact.",
  },
  {
    title: (
      <>
        Learning Resources on Learn<b className="text-orange-600">O</b>sphere
      </>
    ),
    description:
      "Access the courses, quizzes and other learning resources available through your Learnosphere account.",
  },
];

const Trends = () => {
  useEffect(() => {
    AOS.init({
      duration: 400,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  const firstRowTrack = [...firstRowCards, ...firstRowCards];
  const secondRowTrack = [...secondRowCards, ...secondRowCards, ...secondRowCards];

  return (
    <div className="px-6 lg:px-0 py-12 bg-[#fff] w-full font-Poppins lg:m-8 mb-20 overflow-hidden">
      <div className="text-center max-w-3xl mx-auto mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Explore Learning Options Through Learn<b className="text-orange-600">O</b>sphere
        </h2>
        <p className="text-sm md:text-base text-gray-600 mt-2">
          Learnosphere connects students and educators through a platform where students can explore tutoring options according to their academic requirements.
        </p>
      </div>

      {/* First row: moves left to right */}
      <div
        data-aos="fade-up"
        className="relative w-full overflow-hidden py-4 my-2 group"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 md:w-16 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 md:w-16 bg-gradient-to-l from-white to-transparent z-10" />
        <div className="flex w-max animate-marquee-ltr group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copyIdx) => (
            <div
              key={`row1-${copyIdx}`}
              aria-hidden={copyIdx === 1}
              className="flex gap-6 pr-6 shrink-0"
            >
              {firstRowTrack.map((card, idx) => (
                <div
                  key={`r1-${copyIdx}-${idx}`}
                  className="flex justify-center items-center flex-col p-8 shadow-lg w-[300px] sm:w-[360px] md:w-[400px] shrink-0 rounded-xl bg-gradient-to-l from-orange-50 to-white transition-transform duration-300 hover:-translate-y-1"
                >
                  <h2 className="text-2xl font-bold mb-5 text-center">
                    {card.title}
                  </h2>
                  <p className="text-gray-600">{card.description}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Second row: moves right to left */}
      <div
        data-aos="fade-up"
        className="relative w-full overflow-hidden py-4 my-2 group"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 md:w-16 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 md:w-16 bg-gradient-to-l from-white to-transparent z-10" />
        <div className="flex w-max animate-marquee-rtl group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copyIdx) => (
            <div
              key={`row2-${copyIdx}`}
              aria-hidden={copyIdx === 1}
              className="flex gap-6 pr-6 shrink-0"
            >
              {secondRowTrack.map((card, idx) => (
                <div
                  key={`r2-${copyIdx}-${idx}`}
                  className="flex justify-center items-center flex-col p-8 shadow-lg w-[300px] sm:w-[380px] md:w-[440px] shrink-0 rounded-xl bg-gradient-to-l from-orange-50 to-white transition-transform duration-300 hover:-translate-y-1"
                >
                  <h2 className="text-2xl font-bold mb-5 text-center">
                    {card.title}
                  </h2>
                  <p className="text-gray-600">{card.description}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div data-aos="fade-up" className="  m-15  ">
        <div className="absolute z-0 bottom-20 left-20 w-60 h-60 rounded-full border-2 border-orange-300 opacity-40" />
        <div className="absolute z-0 top-1/2 right-1/4 w-32 h-32 rounded-full border-2 border-orange-200 opacity-35" />
        <div className="absolute z-0 top-[70%] left-[40%] w-20 h-20 rounded-full border-2 border-orange-400 opacity-20" />
        <div className="absolute z-0 top-[20%] left-[80%] w-10 h-20 rounded-full border-2 border-orange-300 opacity-20" />

        <div className="flex justify-center items-center flex-col p-6  ">
          <h2 className="text-4xl font-bold text-black m-4 text-center">
            Explore Learning Options Through Learn<b className="text-orange-600">O</b>sphere
          </h2>
          <div className="m-4">
            <div>
              <h3 className="text-l font-bold">Find Home Tuition in Your City</h3>
              <p className="text-gray-600 mb-5 ">
                Explore city-wise home tuition options across India through Learnosphere to discover local tutor profiles based on your location.
              </p>
            </div>
            <h3 className="font-bold">Academic Support for Classes 1 to 12</h3>
            <p className="text-gray-600 mb-5">
              Connect with educators across CBSE, ICSE, and State Boards for school subjects and exam preparation.
            </p>

            <h3 className="font-bold">Simple Profile &amp; Educator Discovery</h3>
            <p className="text-gray-600 mb-5">
              Create your student account, browse educator profiles by class and subject, and connect directly with your chosen tutor.
            </p>
            <h3 className="font-bold">Find the Right Learning Option for Your Child</h3>
            <p className="text-gray-600 mb-5">
              Explore home tuition options according to your child&apos;s class, subject and preferred learning format. Create your Learnosphere account and start exploring available educators.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trends;
