"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Banner from "@/public/Banner.jpeg";
import DynamicFAQSection from "@/components/DynamicFAQSection";

/**
 * Renders a mathematical radical expression cleanly, e.g. √7 with an overline.
 */
const Radical = ({ children, prefix = "" }) => (
  <span className="inline-flex items-baseline font-serif font-semibold text-slate-900">
    {prefix && <span className="mr-0.5">{prefix}</span>}
    <span className="inline-flex items-center">
      <span className="text-orange-600 font-bold mr-[1px]">√</span>
      <span className="border-t-2 border-slate-800 px-0.5 leading-tight">
        {children}
      </span>
    </span>
  </span>
);

/**
 * Renders a vertical fraction a / b.
 */
const Fraction = ({ num, den }) => (
  <span className="inline-flex flex-col items-center align-middle mx-1 text-[0.9em] leading-none font-serif">
    <span className="border-b border-slate-800 px-1 pb-0.5">{num}</span>
    <span className="px-1 pt-0.5">{den}</span>
  </span>
);

/**
 * Highlighted centered equation block.
 */
const EquationBox = ({ children, caption }) => (
  <div className="my-3 bg-orange-50/70 border-l-4 border-orange-500 rounded-r-lg px-4 py-3">
    <div className="text-base md:text-lg font-medium text-slate-900 overflow-x-auto">
      {children}
    </div>
    {caption && (
      <p className="text-xs md:text-sm text-gray-600 mt-1">{caption}</p>
    )}
  </div>
);

/**
 * Reusable section card wrapper matching Learnosphere's design system.
 */
const SectionCard = ({ title, badge, children }) => (
  <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 md:p-7">
    {badge && (
      <span className="inline-block text-xs font-semibold uppercase tracking-wider text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full mb-2">
        {badge}
      </span>
    )}
    {title && (
      <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-3">
        {title}
      </h2>
    )}
    <div className="text-gray-700 text-sm md:text-base leading-relaxed space-y-3">
      {children}
    </div>
  </section>
);

export default function SquareRootOf7Content({ item, slug }) {
  const roundedHeaders =
    Array.isArray(item?.tableData) && item.tableData.length > 0
      ? item.tableData
      : [
          "Decimal places",
          "1 decimal place",
          "2 decimal places",
          "3 decimal places",
          "4 decimal places",
          "6 decimal places",
        ];

  const roundedValues =
    Array.isArray(item?.anotherField) && item.anotherField.length > 0
      ? item.anotherField
      : ["Value of √7", "2.6", "2.65", "2.646", "2.6458", "2.645751"];

  const diffCol1 =
    Array.isArray(item?.anotherField14) && item.anotherField14.length > 0
      ? item.anotherField14
      : ["Expression", "Square of 7", "Square root of 7"];
  const diffCol2 =
    Array.isArray(item?.anotherField15) && item.anotherField15.length > 0
      ? item.anotherField15
      : ["Calculation", "7 × 7", "√7"];
  const diffCol3 =
    Array.isArray(item?.anotherField16) && item.anotherField16.length > 0
      ? item.anotherField16
      : ["Result", "49", "Approximately 2.645751"];

  const relatedLinks = Array.isArray(item?.list3) ? item.list3 : [];

  return (
    <div className="flex flex-col gap-6 mb-6">
      {/* Hero Title */}
      <div className="bg-orange-600 rounded-xl p-5 md:p-6 shadow-md">
        <h1 className="text-white text-xl md:text-3xl font-bold leading-snug">
          {item?.heading1 || "What Is the Square Root of 7? Value and Calculation"}
        </h1>
      </div>

      {/* Banner */}
      <Link href="https://sarvgyat.learnosphere.in/" className="block">
        <Image
          className="rounded-xl w-full h-auto"
          src={Banner}
          alt="Sarvgyan Learnosphere Banner"
        />
      </Link>

      {/* Quick Answer Summary Card */}
      <section className="bg-white rounded-xl border-2 border-orange-200 shadow-sm p-5 md:p-7">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b border-gray-100">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-orange-600">
              Quick Answer
            </span>
            <div className="text-2xl md:text-3xl font-bold text-slate-900 mt-1 flex items-center flex-wrap gap-2">
              <Radical>7</Radical>
              <span>≈ 2.645751311...</span>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs md:text-sm">
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
              <span className="block text-gray-500">Exact Form</span>
              <span className="font-bold text-slate-800">√7</span>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
              <span className="block text-gray-500">Exponent Form</span>
              <span className="font-bold text-slate-800">
                7<sup>1/2</sup>
              </span>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg px-3 py-2 col-span-2 sm:col-span-1">
              <span className="block text-orange-700">Number Type</span>
              <span className="font-bold text-orange-800">Irrational</span>
            </div>
          </div>
        </div>

        <p className="text-gray-700 text-sm md:text-base mt-4 leading-relaxed">
          The square root of 7 is approximately <strong>2.645751311</strong>.
          Because 7 is not a perfect square, its decimal digits continue forever
          without repeating. Its exact value cannot be simplified further, so
          its simplest radical form is <Radical>7</Radical>.
        </p>

        {/* Rounded Values Table */}
        <h3 className="text-base md:text-lg font-semibold text-slate-800 mt-5 mb-2">
          Quick Reference: Rounded Values of √7
        </h3>
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-orange-50 text-slate-800 font-semibold">
              <tr>
                {roundedHeaders.map((header, idx) => (
                  <th
                    key={idx}
                    className="py-2.5 px-3 border-b border-gray-200 whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white">
              <tr>
                {roundedValues.map((val, idx) => (
                  <td
                    key={idx}
                    className={`py-2.5 px-3 whitespace-nowrap ${
                      idx === 0
                        ? "font-semibold text-slate-800 bg-gray-50"
                        : "font-mono text-slate-700"
                    }`}
                  >
                    {val}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 1: What Is the Square Root of 7? */}
      <SectionCard
        badge="Concept"
        title={item?.heading2 || "What Is the Square Root of 7?"}
      >
        <p>
          A <strong>square root</strong> of a number is a value that gives the
          original number when multiplied by itself.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-2">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3.5">
            <p className="font-semibold text-slate-800">
              2 × 2 = 4 → <Radical>4</Radical> = 2
            </p>
            <p className="text-xs text-gray-600 mt-1">
              4 is a perfect square because its square root is a whole number.
            </p>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3.5">
            <p className="font-semibold text-slate-800">
              3 × 3 = 9 → <Radical>9</Radical> = 3
            </p>
            <p className="text-xs text-gray-600 mt-1">
              9 is the next perfect square after 4.
            </p>
          </div>
        </div>
        <p>
          Since <strong>7</strong> lies between <strong>4</strong> and{" "}
          <strong>9</strong>, its square root must lie between{" "}
          <strong>2</strong> and <strong>3</strong>:
        </p>

        {/* Visual Number Line */}
        <div className="my-4 bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
            Visualizing √7 Between 2 and 3
          </p>
          <div className="relative pt-6 pb-2 px-2">
            <div className="h-1.5 bg-slate-300 rounded-full w-full relative">
              {/* Marker at 2 */}
              <div className="absolute left-0 -top-1.5 w-4 h-4 rounded-full bg-slate-700 border-2 border-white shadow" />
              {/* Marker at √7 (~64.6% between 2 and 3) */}
              <div
                className="absolute -top-2 w-5 h-5 rounded-full bg-orange-600 border-2 border-white shadow"
                style={{ left: "64.6%" }}
              />
              {/* Marker at 3 */}
              <div className="absolute right-0 -top-1.5 w-4 h-4 rounded-full bg-slate-700 border-2 border-white shadow" />
            </div>
            <div className="flex justify-between text-xs md:text-sm font-semibold text-slate-700 mt-3">
              <div className="text-left">
                <span className="block">2</span>
                <span className="text-xs text-gray-500">(√4)</span>
              </div>
              <div className="text-center text-orange-600">
                <span className="block font-bold">√7 ≈ 2.646</span>
                <span className="text-xs">(between 2 and 3)</span>
              </div>
              <div className="text-right">
                <span className="block">3</span>
                <span className="text-xs text-gray-500">(√9)</span>
              </div>
            </div>
          </div>
        </div>

        <EquationBox caption="There is no whole number that multiplies by itself to give 7, so √7 is not a whole number.">
          2 &lt; <Radical>7</Radical> &lt; 3
        </EquationBox>
      </SectionCard>

      {/* Section 2: Exact and Decimal Value */}
      <SectionCard
        badge="Forms of √7"
        title={item?.heading3 || "What Is the Exact and Decimal Value of √7?"}
      >
        <p>
          You can write the square root of 7 in three equivalent ways depending
          on whether you need an exact answer or a decimal number for
          calculation:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-2">
          <div className="bg-orange-50/60 border border-orange-200 rounded-lg p-4">
            <span className="text-xs font-semibold text-orange-700 uppercase">
              1. Exact Radical Form
            </span>
            <p className="text-xl font-bold text-slate-900 mt-1">
              <Radical>7</Radical>
            </p>
            <p className="text-xs text-gray-600 mt-1">
              100% exact; no digits are rounded.
            </p>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <span className="text-xs font-semibold text-gray-600 uppercase">
              2. Decimal Approximation
            </span>
            <p className="text-lg font-bold font-mono text-slate-900 mt-1">
              2.645751311...
            </p>
            <p className="text-xs text-gray-600 mt-1">
              Non-terminating, non-repeating decimal.
            </p>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <span className="text-xs font-semibold text-gray-600 uppercase">
              3. Exponential Form
            </span>
            <p className="text-xl font-bold font-serif text-slate-900 mt-1">
              7<sup>1/2</sup>
            </p>
            <p className="text-xs text-gray-600 mt-1">
              7 raised to the power of one-half.
            </p>
          </div>
        </div>
      </SectionCard>

      {/* Section 3: Rational or Irrational (Step-by-Step Proof) */}
      <SectionCard
        badge="Proof"
        title={item?.heading5 || "Is the Square Root of 7 Rational or Irrational?"}
      >
        <p>
          The square root of 7 is an <strong>irrational number</strong>. A
          rational number can be written as a fraction{" "}
          <Fraction num="a" den="b" /> of two integers (with{" "}
          <span className="font-serif italic">b</span> ≠ 0), whereas an
          irrational number cannot.
        </p>
        <p className="font-semibold text-slate-800">
          Proof by Contradiction (5 Simple Steps):
        </p>

        <ol className="space-y-3 mt-2">
          <li className="flex gap-3 bg-gray-50 border border-gray-200 rounded-lg p-4">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-600 text-white text-sm font-bold flex items-center justify-center">
              1
            </span>
            <div>
              <p className="font-semibold text-slate-800">
                Assume the opposite is true
              </p>
              <p className="text-sm text-gray-700 mt-1">
                Suppose <Radical>7</Radical> is rational and can be written as a
                reduced fraction <Fraction num="a" den="b" /> in lowest terms
                (meaning <span className="font-serif italic">a</span> and{" "}
                <span className="font-serif italic">b</span> have no common
                factor other than 1, and{" "}
                <span className="font-serif italic">b</span> ≠ 0):
              </p>
              <div className="mt-2 font-serif text-base text-slate-900 bg-white border border-gray-200 rounded px-3 py-1.5 inline-block">
                <Fraction num="a" den="b" /> = <Radical>7</Radical>
              </div>
            </div>
          </li>

          <li className="flex gap-3 bg-gray-50 border border-gray-200 rounded-lg p-4">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-600 text-white text-sm font-bold flex items-center justify-center">
              2
            </span>
            <div>
              <p className="font-semibold text-slate-800">Square both sides</p>
              <p className="text-sm text-gray-700 mt-1">
                Squaring removes the square root sign:
              </p>
              <div className="mt-2 font-serif text-base text-slate-900 bg-white border border-gray-200 rounded px-3 py-1.5 inline-block">
                a<sup>2</sup> = 7b<sup>2</sup>
              </div>
            </div>
          </li>

          <li className="flex gap-3 bg-gray-50 border border-gray-200 rounded-lg p-4">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-600 text-white text-sm font-bold flex items-center justify-center">
              3
            </span>
            <div>
              <p className="font-semibold text-slate-800">
                Show that <span className="font-serif italic">a</span> is
                divisible by 7
              </p>
              <p className="text-sm text-gray-700 mt-1">
                Since <em>a</em><sup>2</sup> = 7<em>b</em><sup>2</sup>,{" "}
                <em>a</em><sup>2</sup> is a multiple of 7. Because 7 is a prime
                number, <em>a</em> itself must also be divisible by 7. So we can
                write:
              </p>
              <div className="mt-2 font-serif text-base text-slate-900 bg-white border border-gray-200 rounded px-3 py-1.5 inline-block">
                a = 7k &nbsp;(for some integer k)
              </div>
            </div>
          </li>

          <li className="flex gap-3 bg-gray-50 border border-gray-200 rounded-lg p-4">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-600 text-white text-sm font-bold flex items-center justify-center">
              4
            </span>
            <div>
              <p className="font-semibold text-slate-800">
                Substitute back to test <span className="font-serif italic">b</span>
              </p>
              <p className="text-sm text-gray-700 mt-1">
                Replace <em>a</em> with 7<em>k</em> in{" "}
                <em>a</em><sup>2</sup> = 7<em>b</em><sup>2</sup>:
              </p>
              <div className="mt-2 font-serif text-sm md:text-base text-slate-900 bg-white border border-gray-200 rounded px-3 py-2 space-y-1">
                <div>
                  (7k)<sup>2</sup> = 7b<sup>2</sup>
                </div>
                <div>
                  49k<sup>2</sup> = 7b<sup>2</sup>
                </div>
                <div className="font-bold text-orange-700">
                  b<sup>2</sup> = 7k<sup>2</sup>
                </div>
              </div>
              <p className="text-sm text-gray-700 mt-2">
                This means <em>b</em><sup>2</sup> is divisible by 7, so{" "}
                <em>b</em> must also be divisible by 7.
              </p>
            </div>
          </li>

          <li className="flex gap-3 bg-orange-50 border border-orange-200 rounded-lg p-4">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-600 text-white text-sm font-bold flex items-center justify-center">
              5
            </span>
            <div>
              <p className="font-semibold text-slate-900">
                Contradiction → Conclusion
              </p>
              <p className="text-sm text-gray-800 mt-1">
                Both <em>a</em> and <em>b</em> are divisible by 7, which
                contradicts our assumption that <Fraction num="a" den="b" /> was
                in lowest terms. Therefore, <strong>√7 is irrational</strong>.
              </p>
            </div>
          </li>
        </ol>
      </SectionCard>

      {/* Section 4: Can √7 Be Simplified? */}
      <SectionCard
        badge="Simplification"
        title={item?.heading8 || "Can the Square Root of 7 Be Simplified?"}
      >
        <p>
          <strong>No.</strong> The simplest radical form is already{" "}
          <Radical>7</Radical>.
        </p>
        <p>
          To simplify a square root, we look for a{" "}
          <strong>perfect-square factor</strong> (like 4, 9, 16, 25) inside the
          number. Compare <Radical>12</Radical> and <Radical>7</Radical>:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          <div className="bg-green-50/70 border border-green-200 rounded-lg p-4">
            <p className="text-xs font-semibold uppercase text-green-800">
              Can Be Simplified (Example: √12)
            </p>
            <div className="font-serif text-base text-slate-900 mt-2 space-y-1">
              <div>
                <Radical>12</Radical> = <Radical>4 × 3</Radical>
              </div>
              <div>
                = <Radical>4</Radical> × <Radical>3</Radical>
              </div>
              <div className="font-bold text-green-800">
                = 2<Radical>3</Radical>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              4 is a perfect square factor of 12, so it comes outside the root.
            </p>
          </div>
          <div className="bg-orange-50/70 border border-orange-200 rounded-lg p-4">
            <p className="text-xs font-semibold uppercase text-orange-800">
              Cannot Be Simplified (√7)
            </p>
            <div className="font-serif text-base text-slate-900 mt-2">
              <Radical>7</Radical> = <Radical>7</Radical>
            </div>
            <p className="text-xs text-gray-700 mt-2">
              7 is a prime number, so its only factors are 1 and 7. It has no
              perfect-square factor greater than 1.
            </p>
          </div>
        </div>
      </SectionCard>

      {/* Section 5: Long Division Method */}
      <SectionCard
        badge="Step-by-Step Method"
        title={
          item?.heading11 ||
          "How to Find the Square Root of 7 by the Long Division Method"
        }
      >
        <p>
          The long division method lets you find the exact decimal digits of{" "}
          <Radical>7</Radical> one by one without a calculator.
        </p>

        <div className="space-y-4 mt-3">
          {/* Step 1 */}
          <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/70">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="px-2.5 py-0.5 rounded-md bg-orange-600 text-white text-xs font-bold">
                Step 1
              </span>
              <h3 className="font-bold text-slate-800 text-base md:text-lg">
                Group the digits in pairs
              </h3>
            </div>
            <p className="text-sm text-gray-700">
              Write 7 as <strong>7.000000...</strong> and group the digits into
              pairs starting from the decimal point. Each pair of zeros gives
              one decimal digit of the answer.
            </p>
            <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-base font-bold bg-white border border-gray-300 rounded-lg px-3 py-2">
              <span className="px-2 py-0.5 bg-orange-100 text-orange-800 rounded">
                7
              </span>
              <span className="text-gray-400">.</span>
              <span className="px-2 py-0.5 bg-slate-100 rounded">00</span>
              <span className="px-2 py-0.5 bg-slate-100 rounded">00</span>
              <span className="px-2 py-0.5 bg-slate-100 rounded">00</span>
              <span className="px-2 py-0.5 bg-slate-100 rounded">00</span>
            </div>
          </div>

          {/* Step 2 */}
          <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/70">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="px-2.5 py-0.5 rounded-md bg-orange-600 text-white text-xs font-bold">
                Step 2
              </span>
              <h3 className="font-bold text-slate-800 text-base md:text-lg">
                Find the first digit (whole number part)
              </h3>
            </div>
            <p className="text-sm text-gray-700">
              Find the largest whole number whose square is less than or equal to
              7. Since <strong>2 × 2 = 4</strong> (and 3 × 3 = 9 is too large),
              we choose <strong>2</strong>.
            </p>
            <div className="mt-2 bg-white border border-gray-200 rounded-lg p-3 font-mono text-sm space-y-1">
              <div>2 × 2 = 4</div>
              <div>Remainder: 7 − 4 = 3</div>
              <div className="font-bold text-orange-700">
                Quotient so far: 2
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/70">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="px-2.5 py-0.5 rounded-md bg-orange-600 text-white text-xs font-bold">
                Step 3
              </span>
              <h3 className="font-bold text-slate-800 text-base md:text-lg">
                Find the first decimal digit
              </h3>
            </div>
            <p className="text-sm text-gray-700">
              Place a decimal point after 2 and bring down the first pair of
              zeros (<strong>00</strong>), turning the remainder 3 into{" "}
              <strong>300</strong>. Double the current quotient (2 × 2 ={" "}
              <strong>4</strong>) and find the largest digit <em>x</em> such
              that <strong>(40 + x) × x ≤ 300</strong>.
            </p>
            <div className="mt-2 bg-white border border-gray-200 rounded-lg p-3 font-mono text-sm space-y-1">
              <div>Test x = 6: 46 × 6 = 276 (≤ 300, whereas 47 × 7 = 329)</div>
              <div>Remainder: 300 − 276 = 24</div>
              <div className="font-bold text-orange-700">
                Result so far: 2.6
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/70">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="px-2.5 py-0.5 rounded-md bg-orange-600 text-white text-xs font-bold">
                Step 4
              </span>
              <h3 className="font-bold text-slate-800 text-base md:text-lg">
                Find the second decimal digit
              </h3>
            </div>
            <p className="text-sm text-gray-700">
              Bring down the next pair of zeros to make <strong>2400</strong>.
              Double the quotient digits 26 to get <strong>52</strong>, then
              find <em>x</em> so that <strong>(520 + x) × x ≤ 2400</strong>.
            </p>
            <div className="mt-2 bg-white border border-gray-200 rounded-lg p-3 font-mono text-sm space-y-1">
              <div>Test x = 4: 524 × 4 = 2096 (≤ 2400)</div>
              <div>Remainder: 2400 − 2096 = 304</div>
              <div className="font-bold text-orange-700">
                Result so far: 2.64
              </div>
            </div>
          </div>

          {/* Step 5 */}
          <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/70">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="px-2.5 py-0.5 rounded-md bg-orange-600 text-white text-xs font-bold">
                Step 5
              </span>
              <h3 className="font-bold text-slate-800 text-base md:text-lg">
                Continue for more decimal digits
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
              <div className="bg-white border border-gray-200 rounded-lg p-3 font-mono text-xs md:text-sm space-y-1">
                <div className="font-sans font-semibold text-slate-800">
                  3rd decimal digit:
                </div>
                <div>Bring down 00 → 30400</div>
                <div>Double 264 → 528; try x = 5</div>
                <div>5285 × 5 = 26425</div>
                <div>Remainder: 30400 − 26425 = 3975</div>
                <div className="font-bold text-orange-700">Result: 2.645</div>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-3 font-mono text-xs md:text-sm space-y-1">
                <div className="font-sans font-semibold text-slate-800">
                  4th decimal digit:
                </div>
                <div>Bring down 00 → 397500</div>
                <div>Double 2645 → 5290; try x = 7</div>
                <div>52907 × 7 = 370349</div>
                <div>Remainder: 397500 − 370349 = 27151</div>
                <div className="font-bold text-orange-700">Result: 2.6457</div>
              </div>
            </div>
            <EquationBox caption="The number of decimal places you calculate depends on the accuracy needed for your question.">
              Continuing this process gives: <Radical>7</Radical> ≈ 2.645751...
            </EquationBox>
          </div>
        </div>
      </SectionCard>

      {/* Section 6: Estimate & Verify */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SectionCard
          badge="Quick Trick"
          title={item?.heading25 || "How to Estimate the Square Root of 7"}
        >
          <p>
            You can narrow down <Radical>7</Radical> quickly by squaring nearby
            decimals:
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3.5 text-sm space-y-1.5 font-mono">
            <div>2.6² = 6.76 &nbsp;|&nbsp; 2.7² = 7.29</div>
            <div className="font-sans font-semibold text-orange-700">
              → 2.6 &lt; √7 &lt; 2.7
            </div>
            <div className="pt-1 border-t border-gray-200">
              2.64² = 6.9696 &nbsp;|&nbsp; 2.65² = 7.0225
            </div>
            <div className="font-sans font-semibold text-orange-700">
              → 2.64 &lt; √7 &lt; 2.65
            </div>
          </div>
          <p className="text-xs text-gray-600">
            Useful when you need a fast estimate without doing full long
            division.
          </p>
        </SectionCard>

        <SectionCard
          badge="Double Check"
          title={item?.heading28 || "How to Verify the Value of √7"}
        >
          <p>
            To verify an approximate value, square the numbers around it and
            check that 7 lies between them:
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3.5 text-sm space-y-1.5 font-mono">
            <div>2.645² = 6.996025 (just below 7)</div>
            <div>2.646² = 7.001316 (just above 7)</div>
            <div className="font-sans font-semibold text-orange-700 pt-1 border-t border-gray-200">
              → 2.645 &lt; √7 &lt; 2.646
            </div>
          </div>
          <p className="text-xs text-gray-600">
            Rounded to three decimal places, <Radical>7</Radical> ≈{" "}
            <strong>2.646</strong>.
          </p>
        </SectionCard>
      </div>

      {/* Section 7: Positive vs Negative Roots */}
      <SectionCard
        badge="Common Question"
        title={item?.heading32 || "Does the Square Root of 7 Have Two Values?"}
      >
        <p>
          It depends on whether you are reading the radical symbol{" "}
          <Radical>7</Radical> or solving a quadratic equation{" "}
          <em>x</em><sup>2</sup> = 7:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
          <div className="bg-orange-50/70 border border-orange-200 rounded-lg p-4">
            <h3 className="font-bold text-slate-900">
              Principal Root: <Radical>7</Radical>
            </h3>
            <p className="text-sm text-gray-700 mt-1">
              The symbol √ always denotes the <strong>principal (non-negative)</strong>{" "}
              square root:
            </p>
            <p className="font-mono font-bold text-orange-700 mt-2">
              √7 ≈ +2.645751
            </p>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold text-slate-900">
              Equation: <em>x</em><sup>2</sup> = 7
            </h3>
            <p className="text-sm text-gray-700 mt-1">
              An equation has <strong>two solutions</strong> because both
              positive and negative numbers square to 7:
            </p>
            <p className="font-mono text-sm text-slate-800 mt-2">
              x = +√7 ≈ 2.645751 &nbsp;or&nbsp; x = −√7 ≈ −2.645751
            </p>
          </div>
        </div>
      </SectionCard>

      {/* Section 8: Square of 7 vs Square Root of 7 */}
      <SectionCard
        badge="Comparison"
        title={
          item?.heading45 ||
          "Difference Between the Square of 7 and the Square Root of 7"
        }
      >
        <p>
          Students often confuse squaring a number with taking its square root.
          Squaring multiplies 7 by itself, while the square root asks which
          number multiplies by itself to give 7.
        </p>
        <div className="overflow-x-auto rounded-lg border border-gray-200 mt-2">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-orange-50 text-slate-800 font-semibold">
              <tr>
                <th className="py-2.5 px-4 border-b border-gray-200">
                  {diffCol1[0]}
                </th>
                <th className="py-2.5 px-4 border-b border-gray-200">
                  {diffCol2[0]}
                </th>
                <th className="py-2.5 px-4 border-b border-gray-200">
                  {diffCol3[0]}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="py-2.5 px-4 font-semibold text-slate-800">
                  {diffCol1[1]}
                </td>
                <td className="py-2.5 px-4 font-mono">{diffCol2[1]}</td>
                <td className="py-2.5 px-4 font-semibold text-slate-900">
                  {diffCol3[1]}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-semibold text-slate-800">
                  {diffCol1[2]}
                </td>
                <td className="py-2.5 px-4 font-mono">{diffCol2[2]}</td>
                <td className="py-2.5 px-4 font-semibold text-slate-900">
                  {diffCol3[2]}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Explore More */}
      {item?.heading49 && (
        <SectionCard title={item.heading49}>
          <p>
            To understand other mathematical concepts and study related topics,
            explore our guide to{" "}
            <Link
              href="/Mathematicstopic"
              className="text-orange-600 hover:underline font-semibold"
            >
              CBSE mathematics topics for Classes 6 to 12
            </Link>
            .
          </p>
        </SectionCard>
      )}

      {/* Dynamic FAQs */}
      <DynamicFAQSection slug={slug} />

      {/* Maths Related Links */}
      {relatedLinks.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <h2 className="font-bold text-slate-800 text-lg mb-3">
            {item?.heading6 || "Maths Related Links"}
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-orange-600">
            {relatedLinks.map((listItem, index) => (
              <li
                key={index}
                className="bg-gray-100 rounded-lg font-semibold hover:bg-orange-600 hover:text-white transition-all ease-in-out duration-150"
              >
                <Link
                  href={`/Mathematicstopic/${encodeURIComponent(
                    listItem.toLowerCase().replace(/\s+/g, "-")
                  )}`}
                  className="block w-full h-full px-4 py-3"
                >
                  {listItem}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
