"use client";
import { useRouter } from "next/navigation";

export default function OneToOneHomeSection() {
    const router = useRouter();

    const features = [
        {
            emoji: "🎯",
            title: "Ask Questions & Clear Doubts",
            desc: "Ask questions and clear doubts during lessons while spending more time understanding difficult concepts.",
            buttonText: "1-on-1 Classes →"
        },
        {
            emoji: "🧠",
            title: "Tailored to Your Class",
            desc: "Learn according to your class and subject requirements with direct guidance from an educator.",
            buttonText: "Clear My Doubts →"
        },
        {
            emoji: "⚡",
            title: "Practise School Topics",
            desc: "Practise topics covered in school and focus on the areas where you need extra attention.",
            buttonText: "Prep for Exams →"
        },
        {
            emoji: "📚",
            title: "Focused Exam Guidance",
            desc: "Prepare for tests and examinations with focused guidance through one-to-one tutoring.",
            buttonText: "Boost My Skills →"
        },
    ];

    return (
        <section className="w-full py-10 sm:py-16 bg-gradient-to-br from-orange-50 via-orange-100 to-red-50 rounded-3xl my-10 sm:my-20 shadow-xl">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">

                {/* Heading */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center mb-4">
                    Individual Attention Through{" "}
                    <span className="text-orange-600">One-to-One Tuition</span>
                </h2>

                <p className="text-gray-700 text-center max-w-3xl mx-auto mb-8 sm:mb-12 text-base sm:text-lg">
                    Every student has different strengths, questions and areas that need attention. One-to-one tuition gives students the opportunity to work directly with an educator and focus on the topics they need help with.
                </p>

                {/* 4 Glass Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 items-stretch">
                    {features.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col h-full backdrop-blur-xl bg-white/30 border border-white/40 rounded-2xl shadow-xl
                               p-6 text-center hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="text-5xl mb-4">{item.emoji}</div>

                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                {item.title}
                            </h3>

                            <p className="text-gray-700 text-sm leading-relaxed flex-grow">{item.desc}</p>
                            <div className="text-center mt-auto pt-8">
                                <button
                                    onClick={() => router.push("/live-one-to-one")}
                                    className="px-5 py-2 rounded-xl bg-orange-50 backdrop-blur-lg border border-orange-700
                                     text-orange-700 text-sm sm:text-base font-medium whitespace-nowrap hover:text-white shadow-lg hover:bg-orange-700 hover:shadow-xl transition-all duration-300"
                                >
                                    {item.buttonText}
                                </button>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}