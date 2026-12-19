import React from "react";
import Image from "next/image";
import Link from "next/link";
import advantage1 from "@/public/advantage1.svg";
import advantage3 from "@/public/advantage3.png";
import advantage2 from "@/public/advantage2.svg";

import { IoRemoveOutline } from "react-icons/io5";

const Card1 = () => {
  return (
    <div className="bg-[#fff] m-1 md:m-16 mb-20">
      <div className="flex justify-center items-center flex-col">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold pt-8 ml-5 md:ml-0 font-Poppins text-center ">
          Explore More Learning Resources on Learnosphere
        </h2>
        <p className="text-sm md:text-base text-gray-600 text-center max-w-2xl mt-2 px-4">
          Along with home tuition, students can explore additional academic programmes and resources available through Learnosphere.
        </p>

        <IoRemoveOutline size={70} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:gird-cols-2 lg:grid-cols-3 gap-6 m-2 lg:m-0">
        <div className="flex justify-center items-center flex-col">
          <Image
            src={advantage1 || '/PlaceholderImage.png'}
            alt="Live One-to-One Classes"
            width={400}
            height={400}
            className=" object-cover h-[300px] rounded-lg shadow-lg"
            priority
            quality={100}
          />

          <h3 className="text-xl font-Poppins font-bold mt-8 text-center">
            Live One-to-One Classes
          </h3>
          <p className="text-sm text-gray-600 text-center mt-2 max-w-xs">
            Explore interactive live lessons for students who prefer individual online academic support.
          </p>
          <Link href="/live-one-to-one" className="mt-3 text-sm font-bold text-orange-600 hover:underline">
            Explore Live Classes →
          </Link>
        </div>

        <div className="flex justify-center items-center flex-col">
          <Image
            src={advantage2}
            alt="Courses and Exam Preparation"
            width={400}
            height={400}
            className="object-cover rounded-lg h-[300px] shadow-lg"
            priority
            quality={100}
          />

          <h3 className="text-xl font-Poppins font-bold text-center mt-8">
            Courses and Exam Preparation
          </h3>
          <p className="text-sm text-gray-600 text-center mt-2 max-w-xs">
            Explore academic courses and preparation programmes for school learning and competitive examinations.
          </p>
          <Link href="/Courses" className="mt-3 text-sm font-bold text-orange-600 hover:underline">
            Explore Courses →
          </Link>
        </div>

        <div className="flex justify-center items-center flex-col">
          <Image
            src={advantage3}
            alt="Quizzes and Practice Resources"
            width={400}
            height={300}
            className="object-cover rounded-lg h-[300px] shadow-lg"
            quality={100}
            priority
          />

          <h3 className="text-xl font-Poppins font-bold text-center mt-8">
            Quizzes and Practice Resources
          </h3>
          <p className="text-sm text-gray-600 text-center mt-2 max-w-xs">
            Practise different topics, revise concepts and test your understanding through available quizzes and learning resources.
          </p>
          <Link href="/Online-Quiz" className="mt-3 text-sm font-bold text-orange-600 hover:underline">
            Explore Quizzes →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Card1;
