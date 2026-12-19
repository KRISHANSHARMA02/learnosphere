import { buildCanonicalUrl } from "@/src/utils/canonicalHelper";
import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Footer1 from "@/components/Footer1";
import DynamicFAQSection from "@/components/DynamicFAQSection";

export const metadata = {
  title: "Roman Numerals 1 to 100: Chart, Rules & Examples | Learnosphere",
  description:
    "Learn Roman numerals with a 1–100 chart, 7 symbols, class 1–12 conversions, rules, L = 50, examples & practice questions with answers.",
  alternates: {
    canonical: buildCanonicalUrl("roman-numerals"),
  },
};

const basicSymbols = [
  ["I", "1"],
  ["V", "5"],
  ["X", "10"],
  ["L", "50"],
  ["C", "100"],
  ["D", "500"],
  ["M", "1,000"],
];

const schoolClasses = [
  ["Class 1", "I"],
  ["Class 2", "II"],
  ["Class 3", "III"],
  ["Class 4", "IV"],
  ["Class 5", "V"],
  ["Class 6", "VI"],
  ["Class 7", "VII"],
  ["Class 8", "VIII"],
  ["Class 9", "IX"],
  ["Class 10", "X"],
  ["Class 11", "XI"],
  ["Class 12", "XII"],
];

const chart1To50 = [
  ["1", "I", "51", "LI"],
  ["2", "II", "52", "LII"],
  ["3", "III", "53", "LIII"],
  ["4", "IV", "54", "LIV"],
  ["5", "V", "55", "LV"],
  ["6", "VI", "56", "LVI"],
  ["7", "VII", "57", "LVII"],
  ["8", "VIII", "58", "LVIII"],
  ["9", "IX", "59", "LIX"],
  ["10", "X", "60", "LX"],
  ["11", "XI", "61", "LXI"],
  ["12", "XII", "62", "LXII"],
  ["13", "XIII", "63", "LXIII"],
  ["14", "XIV", "64", "LXIV"],
  ["15", "XV", "65", "LXV"],
  ["16", "XVI", "66", "LXVI"],
  ["17", "XVII", "67", "LXVII"],
  ["18", "XVIII", "68", "LXVIII"],
  ["19", "XIX", "69", "LXIX"],
  ["20", "XX", "70", "LXX"],
  ["21", "XXI", "71", "LXXI"],
  ["22", "XXII", "72", "LXXII"],
  ["23", "XXIII", "73", "LXXIII"],
  ["24", "XXIV", "74", "LXXIV"],
  ["25", "XXV", "75", "LXXV"],
  ["26", "XXVI", "76", "LXXVI"],
  ["27", "XXVII", "77", "LXXVII"],
  ["28", "XXVIII", "78", "LXXVIII"],
  ["29", "XXIX", "79", "LXXIX"],
  ["30", "XXX", "80", "LXXX"],
  ["31", "XXXI", "81", "LXXXI"],
  ["32", "XXXII", "82", "LXXXII"],
  ["33", "XXXIII", "83", "LXXXIII"],
  ["34", "XXXIV", "84", "LXXXIV"],
  ["35", "XXXV", "85", "LXXXV"],
  ["36", "XXXVI", "86", "LXXXVI"],
  ["37", "XXXVII", "87", "LXXXVII"],
  ["38", "XXXVIII", "88", "LXXXVIII"],
  ["39", "XXXIX", "89", "LXXXIX"],
  ["40", "XL", "90", "XC"],
  ["41", "XLI", "91", "XCI"],
  ["42", "XLII", "92", "XCII"],
  ["43", "XLIII", "93", "XCIII"],
  ["44", "XLIV", "94", "XCIV"],
  ["45", "XLV", "95", "XCV"],
  ["46", "XLVI", "96", "XCVI"],
  ["47", "XLVII", "97", "XCVII"],
  ["48", "XLVIII", "98", "XCVIII"],
  ["49", "XLIX", "99", "XCIX"],
  ["50", "L", "100", "C"],
];

const hundreds = [
  ["100", "C"],
  ["200", "CC"],
  ["300", "CCC"],
  ["400", "CD"],
  ["500", "D"],
  ["600", "DC"],
  ["700", "DCC"],
  ["800", "DCCC"],
  ["900", "CM"],
  ["1,000", "M"],
];

const lExamples = [
  ["L", "50", "50"],
  ["LI", "50 + 1", "51"],
  ["LV", "50 + 5", "55"],
  ["LX", "50 + 10", "60"],
  ["LXV", "50 + 10 + 5", "65"],
  ["LXX", "50 + 10 + 10", "70"],
  ["LXXX", "50 + 10 + 10 + 10", "80"],
  ["XC", "100 - 10", "90"],
  ["XL", "50 - 10", "40"],
  ["XLVII", "50 - 10 + 5 + 1 + 1", "47"],
];

const subtractivePairs = [
  ["IV", "5 - 1", "4"],
  ["IX", "10 - 1", "9"],
  ["XL", "50 - 10", "40"],
  ["XC", "100 - 10", "90"],
  ["CD", "500 - 100", "400"],
  ["CM", "1,000 - 100", "900"],
];

const commonMistakes = [
  ["IIII", "IV", "4"],
  ["IL", "XLIX", "49"],
  ["IC", "XCIX", "99"],
  ["VV", "X", "10"],
  ["LL", "C", "100"],
  ["DD", "M", "1,000"],
];

export default function RomanNumeralsPage() {
  return (
    <div>
      <Navbar />
      <div className="font-Poppins min-h-screen bg-gray-50 w-full overflow-x-hidden">
        <div className="w-full px-4 sm:px-6 lg:px-10 py-6">
          <h1 className="text-2xl sm:text-4xl font-bold text-center text-orange-600 mt-20 mb-6">
            Roman Numerals: Symbols, Rules, Chart 1 to 100 and Examples
          </h1>
          <p className="text-base sm:text-lg text-gray-700 mb-4 leading-relaxed">
            Roman numerals are a number system that uses seven letters to represent numerical values. The seven basic symbols are{" "}
            <strong>I = 1, V = 5, X = 10, L = 50, C = 100, D = 500 and M = 1,000</strong>.
          </p>
          <p className="text-base sm:text-lg text-gray-700 mb-4 leading-relaxed">
            Roman numerals are written by combining these symbols according to addition and subtraction rules. For example,{" "}
            <strong>VIII = 8</strong>, <strong>XLVII = 47</strong>, <strong>L = 50</strong> and <strong>XC = 90</strong>.
          </p>
          <p className="text-base sm:text-lg text-gray-700 mb-8 leading-relaxed">
            This guide explains Roman numeral symbols, the complete chart from 1 to 100, Roman numerals for school classes, the rules for writing them, and step-by-step methods for converting Roman numerals into numbers and numbers into Roman numerals.
          </p>

          {/* Seven Basic Symbols */}
          <section className="mt-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              Roman Numerals: Seven Basic Symbols and Their Values
            </h2>
            <p className="text-gray-700 mb-4">
              The Roman numeral system uses seven basic letters. Each letter represents a fixed value.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full bg-white border border-gray-300 shadow-sm">
                <thead className="bg-orange-600 text-white">
                  <tr>
                    <th className="py-2.5 px-4 border border-orange-700 text-center">Roman symbol</th>
                    <th className="py-2.5 px-4 border border-orange-700 text-center">Number value</th>
                  </tr>
                </thead>
                <tbody>
                  {basicSymbols.map(([sym, val], idx) => (
                    <tr key={idx} className="text-center even:bg-gray-50">
                      <td className="py-2 px-4 border border-gray-300 font-semibold">{sym}</td>
                      <td className="py-2 px-4 border border-gray-300">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-700 mb-2">These symbols are combined to write other numbers. For example:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-1 mb-4">
              <li>II = 1 + 1 = 2</li>
              <li>VI = 5 + 1 = 6</li>
              <li>XII = 10 + 1 + 1 = 12</li>
              <li>LX = 50 + 10 = 60</li>
              <li>CXX = 100 + 10 + 10 = 120</li>
            </ul>
            <p className="text-gray-700">The value of a Roman numeral depends on the order and combination of its symbols.</p>
          </section>

          {/* School Classes 1 to 12 */}
          <section className="mt-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              Roman Numerals for Classes 1 to 12
            </h2>
            <p className="text-gray-700 mb-4">
              School class numbers are sometimes written using Roman numerals. For example, Class 8 can be written as <strong>Class VIII</strong>, and Class 11 can be written as <strong>Class XI</strong>.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full bg-white border border-gray-300 shadow-sm">
                <thead className="bg-orange-600 text-white">
                  <tr>
                    <th className="py-2.5 px-4 border border-orange-700 text-center">Class number</th>
                    <th className="py-2.5 px-4 border border-orange-700 text-center">Roman numeral</th>
                  </tr>
                </thead>
                <tbody>
                  {schoolClasses.map(([cls, rom], idx) => (
                    <tr key={idx} className="text-center even:bg-gray-50">
                      <td className="py-2 px-4 border border-gray-300">{cls}</td>
                      <td className="py-2 px-4 border border-gray-300 font-semibold">{rom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="font-semibold text-gray-800 mb-2">Quick answers:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Class 7 in Roman numerals is <strong>VII</strong>.</li>
              <li>Class 8 in Roman numerals is <strong>VIII</strong>.</li>
              <li>Class 9 in Roman numerals is <strong>IX</strong>.</li>
              <li>Class 10 in Roman numerals is <strong>X</strong>.</li>
              <li>Class 11 in Roman numerals is <strong>XI</strong>.</li>
              <li>Class 12 in Roman numerals is <strong>XII</strong>.</li>
            </ul>
          </section>

          {/* Chart 1 to 100 */}
          <section className="mt-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              Roman Numerals Chart from 1 to 100
            </h2>
            <p className="text-gray-700 mb-4">
              The following Roman numerals chart shows every number from 1 to 100 and its corresponding Roman numeral. It can be used as a reference when learning, reading or writing Roman numbers.
            </p>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-300 shadow-sm">
                <thead className="bg-orange-600 text-white">
                  <tr>
                    <th className="py-2.5 px-4 border border-orange-700 text-center">Number</th>
                    <th className="py-2.5 px-4 border border-orange-700 text-center">Roman numeral</th>
                    <th className="py-2.5 px-4 border border-orange-700 text-center">Number</th>
                    <th className="py-2.5 px-4 border border-orange-700 text-center">Roman numeral</th>
                  </tr>
                </thead>
                <tbody>
                  {chart1To50.map(([n1, r1, n2, r2], idx) => (
                    <tr key={idx} className="text-center even:bg-gray-50">
                      <td className="py-1.5 px-4 border border-gray-300">{n1}</td>
                      <td className="py-1.5 px-4 border border-gray-300 font-semibold">{r1}</td>
                      <td className="py-1.5 px-4 border border-gray-300">{n2}</td>
                      <td className="py-1.5 px-4 border border-gray-300 font-semibold">{r2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 100 to 1,000 */}
          <section className="mt-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              Roman Numerals from 100 to 1,000
            </h2>
            <p className="text-gray-700 mb-4">
              Roman numerals from 100 to 1,000 are formed by combining C, D and M with other symbols.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full bg-white border border-gray-300 shadow-sm">
                <thead className="bg-orange-600 text-white">
                  <tr>
                    <th className="py-2.5 px-4 border border-orange-700 text-center">Number</th>
                    <th className="py-2.5 px-4 border border-orange-700 text-center">Roman numeral</th>
                  </tr>
                </thead>
                <tbody>
                  {hundreds.map(([num, rom], idx) => (
                    <tr key={idx} className="text-center even:bg-gray-50">
                      <td className="py-2 px-4 border border-gray-300">{num}</td>
                      <td className="py-2 px-4 border border-gray-300 font-semibold">{rom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-700 mb-2">Examples: 150 = CL, 250 = CCL, 450 = CDL, 750 = DCCL, 950 = CML.</p>
          </section>

          {/* What Does L Mean */}
          <section className="mt-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              What Does L Mean in Roman Numerals?
            </h2>
            <p className="text-gray-700 mb-4">
              <strong>L represents 50 in Roman numerals.</strong> It is one of the seven basic Roman numeral symbols.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full bg-white border border-gray-300 shadow-sm">
                <thead className="bg-orange-600 text-white">
                  <tr>
                    <th className="py-2.5 px-4 border border-orange-700 text-center">Roman numeral</th>
                    <th className="py-2.5 px-4 border border-orange-700 text-center">Calculation</th>
                    <th className="py-2.5 px-4 border border-orange-700 text-center">Number</th>
                  </tr>
                </thead>
                <tbody>
                  {lExamples.map(([rom, calc, num], idx) => (
                    <tr key={idx} className="text-center even:bg-gray-50">
                      <td className="py-2 px-4 border border-gray-300 font-semibold">{rom}</td>
                      <td className="py-2 px-4 border border-gray-300">{calc}</td>
                      <td className="py-2 px-4 border border-gray-300">{num}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Rules */}
          <section className="mt-10 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Rules of Roman Numerals</h2>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">1. Addition rule</h3>
              <p className="text-gray-700">When a symbol with a smaller or equal value comes after a symbol with a larger value, its value is added (e.g., VI = 6, VII = 7, XII = 12, LX = 60, XV = 15).</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">2. Subtraction rule</h3>
              <p className="text-gray-700 mb-3">When a smaller symbol is placed before a larger symbol in one of the six permitted pairs, the smaller value is subtracted:</p>
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-300 shadow-sm">
                  <thead className="bg-orange-600 text-white">
                    <tr>
                      <th className="py-2 px-4 border border-orange-700 text-center">Pair</th>
                      <th className="py-2 px-4 border border-orange-700 text-center">Calculation</th>
                      <th className="py-2 px-4 border border-orange-700 text-center">Number</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subtractivePairs.map(([p, c, n], idx) => (
                      <tr key={idx} className="text-center even:bg-gray-50">
                        <td className="py-2 px-4 border border-gray-300 font-semibold">{p}</td>
                        <td className="py-2 px-4 border border-gray-300">{c}</td>
                        <td className="py-2 px-4 border border-gray-300">{n}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">3. Repetition rule</h3>
              <p className="text-gray-700">I, X, C and M can be repeated up to three times consecutively. The symbols V, L and D are not repeated.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">4. Descending order rule</h3>
              <p className="text-gray-700">Roman numeral symbols are generally arranged from larger values to smaller values, except in the permitted subtractive pairs.</p>
            </div>
          </section>

          {/* Conversions */}
          <section className="mt-10 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
              How to Convert Numbers and Roman Numerals
            </h2>
            <p className="text-gray-700"><strong>Number to Roman:</strong> Separate into thousands, hundreds, tens and ones (e.g., 47 = 40 + 7 = XLVII; 94 = 90 + 4 = XCIV; 1987 = MCMLXXXVII).</p>
            <p className="text-gray-700"><strong>Roman to Number:</strong> Read left to right; if a symbol is smaller than the next, subtract it, otherwise add it (e.g., XLVII = 47; MCMXCIV = 1,994; MMXXVI = 2,026).</p>
          </section>

          {/* Common Mistakes */}
          <section className="mt-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Common Roman Numeral Mistakes</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-300 shadow-sm">
                <thead className="bg-orange-600 text-white">
                  <tr>
                    <th className="py-2 px-4 border border-orange-700 text-center">Incorrect form</th>
                    <th className="py-2 px-4 border border-orange-700 text-center">Correct form</th>
                    <th className="py-2 px-4 border border-orange-700 text-center">Number</th>
                  </tr>
                </thead>
                <tbody>
                  {commonMistakes.map(([inc, cor, num], idx) => (
                    <tr key={idx} className="text-center even:bg-gray-50">
                      <td className="py-2 px-4 border border-gray-300">{inc}</td>
                      <td className="py-2 px-4 border border-gray-300 font-semibold">{cor}</td>
                      <td className="py-2 px-4 border border-gray-300">{num}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Explore More */}
          <section className="mt-10 bg-orange-50 border border-orange-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Explore More Maths Topics</h2>
            <p className="text-gray-700">
              Explore more{" "}
              <Link href="/Mathematicstopic" className="text-orange-600 font-semibold hover:underline">
                maths topics
              </Link>{" "}
              on Learnosphere to study additional mathematical concepts and improve your understanding step by step.
            </p>
          </section>

          {/* Dynamic FAQs from PostgreSQL */}
          <DynamicFAQSection slug="roman-numerals" />
        </div>
      </div>
      <Footer1 />
      <Footer />
    </div>
  );
}
