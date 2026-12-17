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
    <div name="about" className="px-6 lg:px-0 py-12 bg-[#fff] w-full font-Poppins lg:m-4">
      <div className="flex flex-col bg-transparent justify-center items-center text-center">
        <p className="text-xs md:text-sm font-bold tracking-wider uppercase text-orange-600 mb-2">
          HOME TUITION FOR CLASSES 1 TO 12
        </p>
        <p className="text-sm md:text-lg leading-relaxed">
          Looking for the right tutor for your child? Explore home tuition through Learnosphere.
          <span className="block md:inline">
            {" "}Find online tutoring and available in-person home tuition options
          </span>{" "}
          based on your child&apos;s class, subject and learning requirements.
        </p>

        <p className="text-sm md:text-lg leading-relaxed mt-3">
          Choose a learning format that suits your needs, explore educator profiles and find academic support for school subjects.
        </p>

        <p className="text-xs md:text-sm italic text-gray-600 leading-relaxed mt-3">
          In-person tutor availability depends on your location and available educators.
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            href="/Student"
            className="bg-orange-600 text-white py-2 px-5 font-Poppins font-bold hover:bg-orange-500 rounded-md transition duration-200"
          >
            Find a Home Tutor
          </Link>
          <Link
            href="/home-tuition"
            className="border border-orange-600 text-orange-700 py-2 px-5 font-Poppins font-bold hover:bg-orange-600 hover:text-white rounded-md transition duration-200"
          >
            Explore Tuition Options
          </Link>
        </div>
      </div>
      <div className="flex justify-center items-center text-center flex-col py-7">
        <h1 className="text-xl md:text-4xl font-extrabold">
          Learn<b className="text-orange-600">O</b>sphere.in - Find Home Tuition
          for Classes 1 to 12
        </h1>
        <h2 className="text-base md:text-xl font-bold text-gray-800 mt-3">
          Explore Home Tuition Options That Suit Your Needs
        </h2>
        <p className="text-sm md:text-base text-gray-600 mt-2 max-w-2xl">
          Every student has different learning requirements. Explore available tutoring formats and choose the option that works best for your child.
        </p>
        <IoRemoveOutline size={50} className="mt-2 md:mt-4" />
      </div>
      <div className="grid gird-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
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
