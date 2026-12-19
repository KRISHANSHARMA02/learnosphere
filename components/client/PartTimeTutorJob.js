"use client";
import { WEB_BACKEND_URL } from "@/src/helper/webbackend_api";
import Footer from "@/components/Footer";
import Footer1 from "@/components/Footer1";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { AiOutlineFileDone } from "react-icons/ai";
import { FaHandHoldingUsd } from "react-icons/fa";
import { FaRegCircleCheck } from "react-icons/fa6";
import { GiArchiveResearch, GiPathDistance } from "react-icons/gi";
import { IoRemoveOutline } from "react-icons/io5";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { SiSimplelogin } from "react-icons/si";
import { VscGitStashApply } from "react-icons/vsc";
import axios from "axios";
import { trackEvent } from "@/src/lib/eventTracker";
import Swal from "sweetalert2";
import Education from "@/public/education.jpg";
import Image from "next/image";
import DynamicFAQSection from "@/components/DynamicFAQSection";

const PartTime = () => {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isContactFocused, setIsContactFocused] = useState(false);
  const [isMessageFocused, setIsMessageFocused] = useState(false);
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("+91");

  const handleContact = (e) => {
    const { value } = e.target;
    if (/^\d{0,10}$/.test(value)) {
      setContact(value);
    }
  };
  // ✅ Fetch countries from backend
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await axios.get(
          `${WEB_BACKEND_URL}/api/route/getAllCountries`
        );
        setCountries(res.data);
      } catch (err) {
        console.error("Error fetching countries:", err);
      }
    };
    fetchCountries();
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccess("");

    const formData = {
      name,
      email,
      contact,
      message,
      countryCode: selectedCountry,
    };

    try {
      const response = await axios.post(
        `${WEB_BACKEND_URL}/api/route/teachercontact`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // Correct the response status check
      if (response.status === 200) {
        trackEvent("PART_TIME_TUTOR_JOB_FORM_SUBMITTED", {
          name,
          email,
          mobile_number: selectedCountry ? `${selectedCountry}${contact}` : contact,
          contact,
          message,
          country_code: selectedCountry,
        });

        setSuccess("Form Submitted Successfully");
        setName("");
        setEmail("");
        setContact("");
        setMessage("");
        setSelectedCountry("+91");

        // SweetAlert for success message
        Swal.fire({
          title: "Thank You for Reaching Out!",
          text: "Your query has been received, and our team will contact you shortly.",
          icon: "success",
        });
      } else {
        setErrors({ general: "Failed to submit the form. Please try again." });
      }
    } catch (error) {
      // Handle error responses
      if (error.response && error.response.data.errors) {
        setErrors(error.response.data.errors);
      } else {
        setErrors({ general: "An error occurred while submitting the form." });
      }
    }
  };
  return (
    <div>
      <Navbar />
      <div className=" flex flex-col gap-2 justify-center items-center bg-gradient-to-r  mt-20 from-red-200 h-[40vh] md:h-[55vh] w-[95vw] m-auto rounded-br-2xl rounded-bl-2xl to-yellow-200">
        <h1 className="font-bold text-[1.2em] sm:text-[1.5em] lg:text-[1.9em] text-center">
          Join Learn<span className="text-orange-600">O</span>sphere as a Part-Time Tutor
        </h1>
        <p className="mt-2 lg:mt-4 text-gray-900 font-semibold text-center text-sm sm:text-base lg:text-lg w-full max-w-5xl">
          Looking for part-time tutoring opportunities?{" "}
          <Link href="/" className="text-orange-600 hover:underline">
            Learnosphere
          </Link>{" "}
          allows teachers and tutors to create their teaching profiles, select the subjects and educational levels they can teach, choose their preferred teaching modes, and set their own base rates.
        </p>
        <p className="mt-2 lg:mt-4 text-gray-900 font-semibold text-center text-sm sm:text-base lg:text-lg w-full max-w-5xl">
          To get started, download the Learnosphere app and complete your teacher registration by following these simple steps.
        </p>
      </div>
      <div className="w-full px-4 sm:px-6 lg:px-10 mt-8 flex flex-col justify-center items-center">
        <h2 className="font-bold text-[1.1em] sm:text-[1.3em] lg:text-[1.5em] text-center">
          How to Register as a Part-Time Tutor on Learnosphere
        </h2>
        <IoRemoveOutline size={50} className="mt-2" />
        <p className="text-gray-700 text-center text-sm sm:text-base mb-6">
          Follow these five steps to create your teacher profile on Learnosphere.
        </p>
        <div className="grid sm:grid-cols-2 grid-cols-1 lg:grid-cols-3 gap-5 w-full">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-base sm:text-lg font-bold text-orange-600 mb-2">
              Step 1: Download the Learnosphere App
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Start by downloading the{" "}
              <a href="https://educator.learnosphere.in" target="_blank" rel="noopener noreferrer" className="text-orange-600 font-semibold hover:underline">
                Learnosphere app
              </a>{" "}
              on your device. You will use the app to register as a teacher and create your teaching profile.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-base sm:text-lg font-bold text-orange-600 mb-2">
              Step 2: Register Your Account
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-2">
              Open the app and complete the teacher registration process by providing your basic details (Name, Age and date of birth, Country, and other required personal details).
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              You can also add your professional information, expertise level and optional social profile links.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-base sm:text-lg font-bold text-orange-600 mb-2">
              Step 3: Complete Your Teaching Profile
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Go to the <strong>Teaching Profile Format</strong> section, select your categories (Academics, Colleges, Competitive, Non-Academics), and fill in Educational Level, Subjects and Skills, Teaching Language, and Target Audience.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-base sm:text-lg font-bold text-orange-600 mb-2">
              Step 4: Select Your Teaching Modes
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Choose how you prefer to provide your teaching services: <strong>Online</strong> (online classes), <strong>Offline</strong> (face-to-face teaching), or <strong>Part-Time</strong> (part-time teaching).
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm sm:col-span-2 lg:col-span-2">
            <h3 className="text-base sm:text-lg font-bold text-orange-600 mb-2">
              Step 5: Set Your Base Rate
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Enter your <strong>Base Rate</strong> based on your expertise, subject, teaching experience and preferred charging method (hourly or monthly). Review your details and complete your teaching profile.
            </p>
          </div>
        </div>
      </div>
      <div className="w-full px-4 sm:px-6 lg:px-10 flex flex-col justify-center items-center mt-10 text-center">
        <h2 className="font-bold text-black text-[1.2em] sm:text-[1.4em]">
          What Happens After You Complete Your Teacher Profile?
        </h2>
        <IoRemoveOutline size={50} className="mt-2" />
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mt-2">
          Once you have successfully completed your registration and teaching profile, you can receive notifications about students who are interested in learning from you and may want to hire you. Keep your teaching categories, subjects, educational levels, teaching modes and base rate accurate and updated.
        </p>
        <div className="mt-6 bg-orange-50 border border-orange-200 rounded-xl p-6 w-full">
          <h2 className="font-bold text-gray-900 text-lg sm:text-xl mb-2">
            Start Your Part-Time Tutoring Journey with Learnosphere
          </h2>
          <p className="text-sm sm:text-base text-gray-700 mb-4">
            Create your teacher profile, showcase your teaching expertise and connect with students looking for learning support.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/become-a-tutor" className="text-orange-600 font-semibold hover:underline">
              Become a Tutor page →
            </Link>
            <Link href="/join-as-teacher" className="text-orange-600 font-semibold hover:underline">
              Join as a Teacher page →
            </Link>
          </div>
        </div>
      </div>

      <div className=" flex flex-col sm:flex-row  mx-6 rounded-xl  p-3 md:p-8 bg-gradient-to-r from-blue-200 to-purple-300 mt-6 ">
        <div className="p-3 w-full sm:w-[60%] 2xl:w-[]">
          <h2 className="font-bold text-[1em] lg:text-[1.4em]">
            Why Should Tutors Join Learn
            <span className="font-bold text-orange-600">O</span>sphere?
          </h2>
          <ol className="flex flex-col gap-3 mt-6 list-decimal px-2 md:px-12">
            <li className="text-[.7em] lg:text-[1em] text-gray-800 ">
              Connect with a large pool of students actively looking for quality
              tutors.
            </li>
            <li className="text-[.7em] lg:text-[1em] text-gray-800 ">
              Choose your own schedule, subjects, and teaching mode
              (online/offline).
            </li>
            <li className="text-[.7em] lg:text-[1em]  text-gray-800 ">
              Get recognized as an expert in your field and expand your tutoring
              career.
            </li>
            <li className="text-[.7em] lg:text-[1em]  text-gray-800 ">
              Manage classes, track student progress, and communicate
              effortlessly through our platform.
            </li>
            <li className="text-[.7em] lg:text-[1em]  text-gray-800 ">
              {" "}
              Receive payments on time with a transparent and secure system.
            </li>
            <li className="text-[.7em] lg:text-[1em]  text-gray-800 ">
              Join a network of educators, share insights, and get support to
              enhance your teaching experience.
            </li>
            <li className="text-[.7em] lg:text-[1em]  text-gray-800 ">
              Access tools to track student performance, manage schedules, and
              optimize your teaching approach.
            </li>
            <li className="text-[.7em] lg:text-[1em]  text-gray-800 ">
              {" "}
              Gain access to resources, workshops, and training to enhance your
              teaching skills.
            </li>
          </ol>
        </div>
        <div className="w-full relative sm:w-[40%]  2xl:w-[25%] mt-4 md:mt-0 p-4 rounded-xl">
          {/* Background Image */}
          <Image
            className="absolute top-0 left-0 rounded-xl object-cover h-full w-full opacity-50"
            src={Education}
            alt=""
          />

          {/* Content Wrapper */}
          <div className="relative z-10  p-4 rounded-xl">
            <h3 className="font-bold text-[1.2em] text-orange-600 text-center mt-4">
              Teacher Query Form
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-2 mt-4">
              <span className="relative">
                <label
                  htmlFor="name"
                  className={`absolute left-2 transition-all ${
                    isFocused || name
                      ? "top-0 text-xs text-blue-600"
                      : "top-1/2 transform -translate-y-1/2 text-gray-500"
                  }`}
                >
                  Name
                </label>
                <input
                  name="name"
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(name !== "")}
                  className="w-full border-b border-gray-800 p-2 pt-5 bg-transparent focus:outline-none focus:border-blue-600 text-[.9em]"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mb-4">{errors.name}</p>
                )}
              </span>

              <span className="relative">
                <label
                  htmlFor="email"
                  className={`absolute left-2 transition-all ${
                    isEmailFocused || email
                      ? "top-0 text-xs text-blue-600"
                      : "top-1/2 transform -translate-y-1/2 text-gray-500"
                  }`}
                >
                  Email
                </label>
                <input
                  name="email"
                  id="email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setIsEmailFocused(true)}
                  onBlur={() => setIsEmailFocused(email !== "")}
                  className="w-full border-b border-gray-800 p-2 pt-5 bg-transparent focus:outline-none focus:border-blue-600 text-[.9em]"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mb-4">{errors.email}</p>
                )}
              </span>

              <span className="relative">
                <label
                  htmlFor="contact"
                  className={`absolute left-2 transition-all ${
                    isContactFocused || contact
                      ? "top-0 text-xs text-blue-600"
                      : "top-1/4 transform -translate-y-1/2 text-gray-500"
                  }`}
                >
                  Mobile Number
                </label>
                <div className="flex  mt-1  p-1   w-full rounded-md  text-[.9em] ">
                  <div className="flex flex-col">
                    <input
                      list="countryCodes"
                      value={selectedCountry}
                      onChange={(e) => {
                        const value = e.target.value;
                        // Allow only numbers, one "+", and hyphens between digits
                        if (/^\+?\d{0,4}(-\d{0,4})*$/.test(value)) {
                          setSelectedCountry(value);
                        }
                      }}
                      placeholder="Code"
                      className=" mt-5 py-1  ml-1text-[.9em] w-[60px] rounded-md pl-2 focus:outline-none "
                      inputMode="numeric"
                      pattern="[\d+-]*"
                    />

                    <datalist id="countryCodes">
                      {countries.map((c) => (
                        <option key={c._id} value={`+${c.countryCode}`}>
                          {c.countryName} ({c.iso2})
                        </option>
                      ))}
                    </datalist>

                    {errors.selectedCountry && (
                      <p className="text-red-500 text-sm mb-2">
                        {errors.selectedCountry}
                      </p>
                    )}
                  </div>
                  <input
                    name="contact"
                    id="contact"
                    type="text"
                    value={contact}
                    onChange={handleContact}
                    onFocus={() => setIsContactFocused(true)}
                    onBlur={() => setIsContactFocused(contact !== "")}
                    className="w-full border-b border-gray-800 p-2 pt-5 bg-transparent focus:outline-none focus:border-blue-600 text-[.9em]"
                  />
                  {errors.contact && (
                    <p className="text-red-500 text-sm mb-4">
                      {errors.contact}
                    </p>
                  )}
                </div>
              </span>

              <span className="relative">
                <label
                  htmlFor="message"
                  className={`absolute left-2 transition-all ${
                    isMessageFocused || message
                      ? "top-0 text-xs text-blue-600"
                      : " top-1/3 transform -translate-y-1/2 text-gray-500"
                  }`}
                >
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onFocus={() => setIsMessageFocused(true)}
                  onBlur={() => setIsMessageFocused(message !== "")}
                  className="w-full border-b border-gray-800 p-2 pt-5 bg-transparent focus:outline-none focus:border-blue-600 text-[.9em] h-24 resize-none"
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mb-4">{errors.message}</p>
                )}
              </span>

              <div>
                <button
                  type="submit"
                  className="bg-orange-600 p-2 text-white font-bold mt-2 rounded-lg w-full"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <DynamicFAQSection slug="part-time-tutor-jobs" />
      <Footer1 />
      <Footer />
    </div>
  );
};

export default PartTime;
