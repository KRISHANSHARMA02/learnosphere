import React from "react";
import Link from "next/link";
import { IoRemoveOutline } from "react-icons/io5";
import Image from "next/image";
import trophy from "@/public/trophy.svg";
import tech from "@/public/tech.svg";
import growth from "@/public/growth.svg";
import navigation from "@/public/navigation.svg";

const About = () => {
  const Success = [
    {
      id: 1,
      src: trophy,
      heading: "Online Home Tuition",
      paragraph:
        "Learn from home through live online lessons with an educator. Students can discuss school subjects, ask questions and work through difficult concepts during interactive learning sessions.",
    },
    {
      id: 2,
      src: tech,
      heading: "In-Person Home Tuition",
      paragraph:
        "Prefer face-to-face learning? Explore educators who offer tuition at the student's home. Find available options according to your location, class and subject requirements.",
    },
    {
      id: 3,
      src: growth,
      heading: "One-to-One Personalised Tuition",
      paragraph:
        "Give your child individual attention through one-to-one learning. Students can discuss difficult topics, clear doubts and learn according to their academic requirements and pace.",
    },
    {
      id: 4,
      src: navigation,
      heading: "Find Home Tuition in Your City",
      paragraph:
        "Looking for home tuition in your area? Explore city-wise home tuition options across India through Learnosphere. Select your city to discover local tutor profiles and available tutoring options based on your location.",
      href: "/home-tuition",
      cta: "Explore Home Tuition by City",
    },
  ];

  return (
    <div name="about" className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 bg-[#fff] w-full font-Poppins">
      <div className="w-full flex flex-col justify-center items-center text-center">
        <h1 className="w-full text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-gray-900 leading-tight">
          Learn<span className="text-orange-600">O</span>sphere.in - Find Home Tuition
          for Classes 1 to 12
        </h1>

        <div className="w-full mt-4 sm:mt-5 space-y-3 text-gray-700">
          <p className="w-full text-sm sm:text-base md:text-lg leading-relaxed">
            Looking for the right tutor for your child? Explore home tuition through Learnosphere.{" "}
            Find online tutoring and available in-person home tuition options based on your child&apos;s class, subject and learning requirements.
          </p>

          <p className="w-full text-sm sm:text-base md:text-lg leading-relaxed">
            Choose a learning format that suits your needs, explore educator profiles and find academic support for school subjects.
          </p>

          <p className="w-full text-xs sm:text-sm italic text-gray-500 leading-relaxed pt-1">
            In-person tutor availability depends on your location and available educators.
          </p>
        </div>

        <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row w-full sm:w-auto justify-center items-center gap-3">
          <Link
            href="/Student"
            className="w-full sm:w-auto bg-orange-600 text-white py-2.5 px-6 font-Poppins font-bold hover:bg-orange-500 rounded-md transition duration-200 shadow-sm text-center"
          >
            Find a Home Tutor
          </Link>
          <Link
            href="/home-tuition"
            className="w-full sm:w-auto border border-orange-600 text-orange-700 py-2.5 px-6 font-Poppins font-bold hover:bg-orange-600 hover:text-white rounded-md transition duration-200 text-center"
          >
            Explore Tuition Options
          </Link>
        </div>
      </div>

      <div className="flex justify-center items-center text-center flex-col pt-8 sm:pt-10 pb-6 sm:pb-7">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
          Explore Home Tuition Options That Suit Your Needs
        </h2>
        <p className="text-sm sm:text-base text-gray-600 mt-2 w-full max-w-3xl leading-relaxed">
          Every student has different learning requirements. Explore available tutoring formats and choose the option that works best for your child.
        </p>
        <IoRemoveOutline size={50} className="mt-2 md:mt-4 text-orange-600" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Success.map(({ id, src, heading, paragraph, href, cta }) => (
          <div
            key={id}
            className="flex justify-center items-center flex-col p-3 shadow-lg w-full rounded-xl"
          >
            <Image
              src={src || '/PlaceholderImage.png'}
              height={80}
              width={80}
              alt={`${heading} in personalized tutoring`}
              className="h-20 w-20 sm:h-24 sm:w-24 object-contain"
              priority
              sizes="(max-width: 768px) 60px, 80px"
            />
            <h2 className="text-lg md:text-xl text-left font-bold pt-3 px-3 text-orange-600">
              {heading}
            </h2>
            <p className="font-semibold text-left text-slate-600 px-3">
              {paragraph}
            </p>
            {href && (
              <Link
                href={href}
                className="mt-3 text-sm font-bold text-orange-600 hover:underline px-3 self-start"
              >
                {cta} →
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
