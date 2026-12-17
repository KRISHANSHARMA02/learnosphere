// "use client"
// import React from 'react'
// import { IoRemoveOutline } from 'react-icons/io5';
// import { IoCallOutline } from "react-icons/io5";
// import { IoIosSearch } from "react-icons/io";
// import { SlCalender } from "react-icons/sl";

// const Whyus = () => {
//   return (
//     <div className='bg-[#fff] m-5 md:m-4 mt-[5rem]'>
//       <div className='flex items-center flex-col justify-center '>
//         <h2 className='text-xl sm:text-[1.5em] md:text-3xl font-Poppins font-bold pt-5'>Learning has never been this easy!</h2>
//         <IoRemoveOutline size={70} />
//       </div>
//       <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full'>
//         <div className='flex flex-col justify-start rounded-lg bg-gradient-to-l from-orange-50 to-white p-2 w-full 2xl:h-[32vh] 2xl:w-96 mb-10 shadow-lg'>
//           <IoCallOutline size={40} className='text-orange-500 ml-4 animate-bounce' />
//           <h3 className='text-sm md:text-xl font-Poppins text-left font-bold pt-4 px-3'>Find your perfect Educator match</h3>
//           <p className='text-base md:text-lg font-Poppins text-gray-700 text-left text-balance pt-3 px-3'>
//           Search the profile of educators in all subject areas. Everything you need to find a perfect teacher is at your fingertips – subjects, grades, prices, reviews, bios, and more. They’ve all been checked and verified for your peace of mind.
//           </p>
//         </div>
//         <div className='flex flex-col justify-start rounded-lg bg-gradient-to-l from-orange-50 p-2 to-white w-full  2xl:h-[32vh] 2xl:w-96   mb-10 shadow-lg'>
//           <IoIosSearch size={40} className='text-orange-500 ml-4 animate-bounce' />
//           <h3 className='text-sm md:text-xl font-Poppins text-left font-bold pt-2 px-3'>Meet your perfect educator</h3>
//           <p className='text-base md:text-lg font-Poppins text-gray-700 text-left text-balance pt-3 px-3'>
//             Shortlist your perfectly matched educators then connect directly via the Learnosphere app or website. Booking your tutorial is easy, convenient and secure. Connect in person from anywhere in your nearby area!
//           </p>
//         </div>
//         <div className='flex flex-col justify-start bg-gradient-to-l from-orange-50 p-2 to-white rounded-lg w-full  2xl:h-[32vh] 2xl:w-96 mb-10 shadow-lg'>
//           <SlCalender size={40} className='text-orange-500 ml-4 animate-bounce' />
//           <h3 className='text-sm md:text-xl font-Poppins text-left font-bold pt-2 px-3'>Know you’re safeguarded</h3>
//           <p className='text-base md:text-lg font-Poppins text-gray-700 text-left text-balance px-3 pt-3'>
//             Rest assured that you’re covered by the protections and safeguards of the Learnosphere platform. All tutorials are backed by our 100% money back satisfaction guarantee. You focus on finding your perfect educator, we’ll do the rest!
//           </p>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Whyus

"use client";
import React from "react";
import { IoRemoveOutline, IoCallOutline } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";
import { SlCalender } from "react-icons/sl";

const Whyus = () => {
  return (
    <div className="bg-white px-4 sm:px-6 lg:px-12 xl:px-20 mt-20 mb-16">
      {/* Header */}
      <div className="flex flex-col items-center justify-center text-center">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-Poppins font-bold pt-5">
          Find and Connect with an Educator Through Learnosphere
        </h2>
        <p className="text-sm sm:text-base text-gray-600 font-Poppins mt-2">
          Getting started with Learnosphere involves three simple steps.
        </p>
        <IoRemoveOutline size={60} className="text-orange-500 mt-2" />
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {/* Card 1 */}
        <div className="flex flex-col justify-start bg-gradient-to-l from-orange-50 to-white rounded-xl p-5 shadow-md hover:shadow-xl transition-all duration-300">
          <IoCallOutline size={40} className="text-orange-500 mb-4 animate-bounce" />
          <h3 className="text-base sm:text-lg md:text-xl font-Poppins font-bold mb-2">
            1. Create Your Student Account
          </h3>
          <p className="text-sm sm:text-base text-gray-700 font-Poppins">
            Register on Learnosphere and complete your student profile with details such as your class, subjects and learning preferences.
          </p>
        </div>

        {/* Card 2 */}
        <div className="flex flex-col justify-start bg-gradient-to-l from-orange-50 to-white rounded-xl p-5 shadow-md hover:shadow-xl transition-all duration-300">
          <IoIosSearch size={40} className="text-orange-500 mb-4 animate-bounce" />
          <h3 className="text-base sm:text-lg md:text-xl font-Poppins font-bold mb-2">
            2. Explore Educator Profiles
          </h3>
          <p className="text-sm sm:text-base text-gray-700 font-Poppins">
            Browse available educator profiles according to your class, subject and preferred learning format. Review the relevant profile information before making your choice.
          </p>
        </div>

        {/* Card 3 */}
        <div className="flex flex-col justify-start bg-gradient-to-l from-orange-50 to-white rounded-xl p-5 shadow-md hover:shadow-xl transition-all duration-300">
          <SlCalender size={40} className="text-orange-500 mb-4 animate-bounce" />
          <h3 className="text-base sm:text-lg md:text-xl font-Poppins font-bold mb-2">
            3. Connect with Your Selected Educator
          </h3>
          <p className="text-sm sm:text-base text-gray-700 font-Poppins">
            Follow the platform&apos;s process to access tutor contact details and connect with your selected educator. Discuss your learning requirements and arrange the next steps.
          </p>
        </div>
      </div>
      <p className="mt-6 text-center text-xs sm:text-sm italic text-gray-600 font-Poppins">
        Student registration is required before accessing tutor contact details through Learnosphere.
      </p>
    </div>
  );
};

export default Whyus;
