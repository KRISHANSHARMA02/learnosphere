"use client";
import React, { useEffect, Suspense, lazy } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import { IoRemoveOutline } from "react-icons/io5";
import {
  Laptop,
  Home as HomeIcon,
  UserCheck,
  MapPin,
  BookOpen,
  GraduationCap,
  CheckCircle2,
  UserPlus,
  Search,
  PhoneCall,
  Layers,
  Users,
  FileText,
  Video,
  Award,
  HelpCircle,
  ArrowRight,
} from "lucide-react";

import Navbar from "@/components/Navbar";
const Home = lazy(() => import("@/components/Home"));
import Footer1 from "@/components/Footer1";
import Footer from "@/components/Footer";
import Sociallinks2 from "@/components/Sociallinks2";
import Popup from "@/components/Popup";
import Faqs from "@/components/Faqs";
import Chatbot from "@/components/Chatbot";

const tuitionOptions = [
  {
    icon: Laptop,
    title: "Online Home Tuition",
    description:
      "Learn from home through live online lessons with an educator. Students can discuss school subjects, ask questions and work through difficult concepts during interactive learning sessions.",
  },
  {
    icon: HomeIcon,
    title: "In-Person Home Tuition",
    description:
      "Prefer face-to-face learning? Explore educators who offer tuition at the student's home. Find available options according to your location, class and subject requirements.",
  },
  {
    icon: UserCheck,
    title: "One-to-One Personalised Tuition",
    description:
      "Give your child individual attention through one-to-one learning. Students can discuss difficult topics, clear doubts and learn according to their academic requirements and pace.",
  },
];

const classGroups = [
  {
    badge: "Classes 1 to 5",
    title: "Primary Classes (Classes 1 to 5)",
    description:
      "Build a strong foundation in school subjects. Explore academic support for Mathematics, English, Environmental Studies and other primary-level subjects.",
  },
  {
    badge: "Classes 6 to 8",
    title: "Middle School (Classes 6 to 8)",
    description:
      "Develop a better understanding of school subjects with focused support in Mathematics, Science, English, Social Science and more.",
  },
  {
    badge: "Classes 9 and 10",
    title: "Secondary School (Classes 9 and 10)",
    description:
      "Strengthen subject understanding, clear chapter-wise doubts and prepare for school assessments and board examinations.",
  },
  {
    badge: "Classes 11 and 12",
    title: "Senior Secondary (Classes 11 and 12)",
    description:
      "Explore subject-specific tutoring for Physics, Chemistry, Mathematics, Biology, Accountancy, Economics and other available subjects.",
  },
];

const popularSubjects = [
  "Mathematics",
  "Science",
  "English",
  "Social Science",
  "Physics",
  "Chemistry",
  "Biology",
  "Accountancy",
  "Economics",
  "Computer Science",
  "Hindi",
  "Other available school subjects",
];

const educationalBoards = [
  { name: "CBSE", href: "/CBSE" },
  { name: "ICSE", href: "/ICSE-Related" },
  { name: "State Boards", href: "/State_Board" },
];

const oneToOneBenefits = [
  "Ask questions and clear doubts during lessons.",
  "Spend more time understanding difficult concepts.",
  "Learn according to their class and subject requirements.",
  "Practise topics covered in school.",
  "Prepare for tests and examinations with focused guidance.",
];

const howItWorksSteps = [
  {
    icon: UserPlus,
    title: "1. Create Your Student Account",
    description:
      "Register on Learnosphere and complete your student profile with details such as your class, subjects and learning preferences.",
  },
  {
    icon: Search,
    title: "2. Explore Educator Profiles",
    description:
      "Browse available educator profiles according to your class, subject and preferred learning format. Review the relevant profile information before making your choice.",
  },
  {
    icon: PhoneCall,
    title: "3. Connect with Your Selected Educator",
    description:
      "Follow the platform's process to access tutor contact details and connect with your selected educator. Discuss your learning requirements and arrange the next steps.",
  },
];

const whyChooseItems = [
  {
    icon: Layers,
    title: "Different Learning Formats",
    description:
      "Explore online tutoring and available in-person home tuition options according to your location and preferences.",
  },
  {
    icon: UserCheck,
    title: "One-to-One Learning",
    description:
      "Explore individual tutoring options that allow students to discuss their questions and learning requirements directly with an educator.",
  },
  {
    icon: GraduationCap,
    title: "Multiple Classes and Subjects",
    description:
      "Find academic tutoring options for Classes 1 to 12 across a range of school subjects and educational boards.",
  },
  {
    icon: Users,
    title: "Educator Profiles",
    description:
      "Explore available educator information, including subjects and relevant teaching details, before deciding whom to contact.",
  },
  {
    icon: FileText,
    title: "Learning Resources",
    description:
      "Access the courses, quizzes and other learning resources available through your Learnosphere account.",
  },
];

const otherResources = [
  {
    icon: Video,
    title: "Live One-to-One Classes",
    description:
      "Explore interactive live lessons for students who prefer individual online academic support.",
    cta: "Explore Live Classes",
    href: "/live-one-to-one",
  },
  {
    icon: Award,
    title: "Courses and Exam Preparation",
    description:
      "Explore academic courses and preparation programmes for school learning and competitive examinations",
    cta: "Explore Courses",
    href: "/Courses",
  },
  {
    icon: HelpCircle,
    title: "Quizzes and Practice Resources",
    description:
      "Practise different topics, revise concepts and test your understanding through available quizzes and learning resources.",
    cta: "Explore Quizzes",
    href: "/Online-Quiz",
  },
];

const Page = ({ initialSlides }) => {
  useEffect(() => {
    AOS.init({
      duration: 400,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  return (
    <div className="bg-white text-gray-900">
      <Navbar />
      <Sociallinks2 />

      {/* Dynamic PostgreSQL Hero Banner Slider */}
      <Suspense>
        <Home initialSlides={initialSlides} />
      </Suspense>

      <Popup />

      <main className="lg:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 font-Poppins">
        {/* Section 1: Hero Section */}
        <section
          aria-labelledby="hero-heading"
          className="py-12 md:py-16 text-center max-w-4xl mx-auto"
        >
          <p className="inline-block px-4 py-1.5 mb-4 text-xs sm:text-sm font-bold tracking-wider uppercase text-orange-700 bg-orange-50 border border-orange-200 rounded-full">
            HOME TUITION FOR CLASSES 1 TO 12
          </p>
          <h1
            id="hero-heading"
            className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight"
          >
            Find Home Tuition for Classes 1 to 12
          </h1>
          <div className="flex justify-center">
            <IoRemoveOutline size={50} className="text-orange-500 mt-2" />
          </div>
          <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mt-3">
            Looking for the right tutor for your child? Explore home tuition through
            Learnosphere. Find online tutoring and available in-person home tuition options
            based on your child&apos;s class, subject and learning requirements.
          </p>
          <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mt-3">
            Choose a learning format that suits your needs, explore educator profiles and
            find academic support for school subjects.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/Student"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
            >
              <span>Find a Home Tutor</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/home-tuition"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-50 border border-orange-700 text-orange-700 hover:bg-orange-700 hover:text-white font-bold rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
            >
              <span>Explore Tuition Options</span>
            </Link>
          </div>
          <p className="mt-4 text-xs sm:text-sm italic text-gray-600">
            In-person tutor availability depends on your location and available educators.
          </p>
        </section>

        {/* Section 2: Home Tuition Options */}
        <section
          data-aos="fade-up"
          aria-labelledby="tuition-options-heading"
          className="py-12"
        >
          <div className="text-center max-w-3xl mx-auto">
            <h2
              id="tuition-options-heading"
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900"
            >
              Explore Home Tuition Options That Suit Your Needs
            </h2>
            <div className="flex justify-center">
              <IoRemoveOutline size={50} className="text-orange-500 mt-1" />
            </div>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mt-2">
              Every student has different learning requirements. Explore available tutoring
              formats and choose the option that works best for your child.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {tuitionOptions.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex flex-col justify-start bg-gradient-to-l from-orange-50 to-white rounded-2xl p-6 border border-orange-100 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                  {title}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: City Directory */}
        <section
          data-aos="fade-up"
          aria-labelledby="city-directory-heading"
          className="my-12 py-12 px-6 sm:px-10 bg-gradient-to-br from-orange-50 via-orange-100 to-red-50 rounded-3xl shadow-lg text-center"
        >
          <div className="max-w-3xl mx-auto">
            <div className="w-12 h-12 rounded-full bg-white text-orange-600 flex items-center justify-center mx-auto mb-4 shadow-sm">
              <MapPin className="w-6 h-6" />
            </div>
            <h2
              id="city-directory-heading"
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900"
            >
              Find Home Tuition in Your City
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mt-4 leading-relaxed">
              Looking for home tuition in your area? Explore city-wise home tuition options
              across India through Learnosphere. Select your city to discover local tutor
              profiles and available tutoring options based on your location.
            </p>
            <div className="mt-7">
              <Link
                href="/home-tuition"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
              >
                <span>Explore Home Tuition by City</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Section 4: Tuition by Class */}
        <section
          data-aos="fade-up"
          aria-labelledby="tuition-by-class-heading"
          className="py-12"
        >
          <div className="text-center max-w-3xl mx-auto">
            <h2
              id="tuition-by-class-heading"
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900"
            >
              Find Home Tutors for Classes 1 to 12
            </h2>
            <div className="flex justify-center">
              <IoRemoveOutline size={50} className="text-orange-500 mt-1" />
            </div>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mt-2">
              Explore academic tutoring options according to your child&apos;s current class.
              From foundational subjects to senior secondary academics, find educators based
              on the student&apos;s learning requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {classGroups.map(({ badge, title, description }) => (
              <div
                key={title}
                className="bg-slate-50 border-2 border-gray-100 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <span className="self-start px-3 py-1 bg-slate-900 text-white text-xs font-bold rounded-lg mb-4">
                  {badge}
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/Student"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
            >
              <span>Find Tutors for Classes 1 to 12</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Section 5: Subjects and Educational Boards */}
        <section
          data-aos="fade-up"
          aria-labelledby="subjects-boards-heading"
          className="py-12"
        >
          <div className="text-center max-w-3xl mx-auto">
            <h2
              id="subjects-boards-heading"
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900"
            >
              Find Tutors by Subject and Educational Board
            </h2>
            <div className="flex justify-center">
              <IoRemoveOutline size={50} className="text-orange-500 mt-1" />
            </div>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mt-2">
              Looking for help with a particular school subject? Explore available educators
              according to the student&apos;s class, subject and educational board.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
            {/* Popular Subjects */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-md">
              <div className="flex items-center gap-3 mb-5">
                <BookOpen className="w-6 h-6 text-orange-600" />
                <h3 className="text-xl font-bold text-gray-900">Popular Subjects</h3>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {popularSubjects.map((subject) => (
                  <li
                    key={subject}
                    className="flex items-center gap-2 text-sm sm:text-base text-gray-800 bg-orange-50/70 px-3.5 py-2.5 rounded-xl border border-orange-100"
                  >
                    <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                    <span>{subject}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Educational Boards */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <GraduationCap className="w-6 h-6 text-orange-600" />
                  <h3 className="text-xl font-bold text-gray-900">
                    Educational Boards
                  </h3>
                </div>
                <div className="flex flex-col gap-4">
                  {educationalBoards.map((board) => (
                    <Link
                      key={board.name}
                      href={board.href}
                      className="flex items-center justify-between px-5 py-4 rounded-xl bg-gradient-to-l from-orange-50 to-white border border-orange-200 hover:border-orange-500 hover:shadow-md transition-all duration-200 font-semibold text-gray-900"
                    >
                      <span>{board.name}</span>
                      <ArrowRight className="w-5 h-5 text-orange-600" />
                    </Link>
                  ))}
                </div>
              </div>
              <p className="mt-6 text-sm text-gray-600 leading-relaxed">
                Explore tutoring options according to your academic requirements. Educator
                availability may vary by class, subject and location.
              </p>
            </div>
          </div>
        </section>

        {/* Section 6: One-to-One Learning */}
        <section
          data-aos="fade-up"
          aria-labelledby="one-to-one-heading"
          className="my-12 py-12 px-6 sm:px-10 bg-gradient-to-br from-orange-50 via-orange-100 to-red-50 rounded-3xl shadow-xl"
        >
          <div className="max-w-4xl mx-auto">
            <h2
              id="one-to-one-heading"
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 text-center"
            >
              Individual Attention Through One-to-One Tuition
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 text-center mt-4 leading-relaxed">
              Every student has different strengths, questions and areas that need
              attention. One-to-one tuition gives students the opportunity to work
              directly with an educator and focus on the topics they need help with.
            </p>

            <div className="mt-8 bg-white/80 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white shadow-md">
              <p className="font-bold text-gray-900 mb-4 text-base sm:text-lg">
                Students can:
              </p>
              <ul className="space-y-3">
                {oneToOneBenefits.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-base text-gray-800"
                  >
                    <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm sm:text-base text-gray-700 font-medium">
                Explore one-to-one tutoring options through Learnosphere.
              </p>
              <div className="mt-5">
                <Link
                  href="/live-one-to-one"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
                >
                  <span>Explore One-to-One Classes</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: How Learnosphere Works */}
        <section
          data-aos="fade-up"
          aria-labelledby="how-it-works-heading"
          className="py-12"
        >
          <div className="text-center max-w-3xl mx-auto">
            <h2
              id="how-it-works-heading"
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900"
            >
              Find and Connect with an Educator Through Learnosphere
            </h2>
            <div className="flex justify-center">
              <IoRemoveOutline size={50} className="text-orange-500 mt-1" />
            </div>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mt-2">
              Getting started with Learnosphere involves three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {howItWorksSteps.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex flex-col justify-start bg-gradient-to-l from-orange-50 to-white rounded-2xl p-6 border border-orange-100 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-600 text-white flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                  {title}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs sm:text-sm italic text-gray-600">
            Student registration is required before accessing tutor contact details through
            Learnosphere.
          </p>
        </section>

        {/* Section 8: Why Choose Learnosphere? */}
        <section
          data-aos="fade-up"
          aria-labelledby="why-choose-heading"
          className="py-12"
        >
          <div className="text-center max-w-3xl mx-auto">
            <h2
              id="why-choose-heading"
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900"
            >
              Explore Learning Options Through Learnosphere
            </h2>
            <div className="flex justify-center">
              <IoRemoveOutline size={50} className="text-orange-500 mt-1" />
            </div>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mt-2">
              Learnosphere connects students and educators through a platform where students
              can explore tutoring options according to their academic requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {whyChooseItems.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-orange-600 mb-2">{title}</h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 9: Other Learning Opportunities */}
        <section
          data-aos="fade-up"
          aria-labelledby="other-resources-heading"
          className="py-12"
        >
          <div className="text-center max-w-3xl mx-auto">
            <h2
              id="other-resources-heading"
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900"
            >
              Explore More Learning Resources on Learnosphere
            </h2>
            <div className="flex justify-center">
              <IoRemoveOutline size={50} className="text-orange-500 mt-1" />
            </div>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mt-2">
              Along with home tuition, students can explore additional academic programmes
              and resources available through Learnosphere.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {otherResources.map(({ icon: Icon, title, description, cta, href }) => (
              <div
                key={title}
                className="flex flex-col justify-between bg-slate-50 rounded-2xl p-6 border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                    {title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    {description}
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href={href}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-orange-50 border border-orange-700 text-orange-700 hover:bg-orange-700 hover:text-white font-semibold transition-all duration-200"
                  >
                    <span>{cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 10: Final Call to Action */}
        <section
          data-aos="fade-up"
          aria-labelledby="final-cta-heading"
          className="my-10 py-12 px-6 sm:px-10 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-3xl shadow-xl text-center"
        >
          <div className="max-w-3xl mx-auto">
            <h2
              id="final-cta-heading"
              className="text-2xl md:text-3xl lg:text-4xl font-bold"
            >
              Find the Right Learning Option for Your Child
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-orange-50 mt-4 leading-relaxed">
              Explore home tuition options according to your child&apos;s class, subject and
              preferred learning format. Create your Learnosphere account and start
              exploring available educators.
            </p>
            <div className="mt-7">
              <Link
                href="/Student"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-white text-orange-700 hover:bg-orange-50 font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
              >
                <span>Create Student Account</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Section 11: Frequently Asked Questions */}
        <div data-aos="fade-up">
          <Faqs />
        </div>
      </main>

      <Chatbot />
      <div data-aos="fade-up">
        <Footer1 />
      </div>
      <Footer />
    </div>
  );
};

export default Page;
