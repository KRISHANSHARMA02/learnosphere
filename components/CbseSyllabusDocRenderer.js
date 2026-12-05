"use client";
import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Footer1 from "@/components/Footer1";

function renderSegments(segs) {
  if (!Array.isArray(segs)) return null;
  return segs.map((seg, idx) => {
    if (seg.br) return <br key={idx} />;
    if (seg.href) {
      const isExternal = /^https?:\/\//i.test(seg.href);
      if (isExternal) {
        return (
          <a
            key={idx}
            href={seg.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-600 font-semibold underline hover:text-orange-700"
          >
            {seg.text}
          </a>
        );
      }
      return (
        <Link
          key={idx}
          href={seg.href}
          className="text-orange-600 font-semibold underline hover:text-orange-700"
        >
          {seg.text}
        </Link>
      );
    }
    return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
  });
}

export default function CbseSyllabusDocRenderer({ h1, blocks, topSlot = null }) {
  // Group blocks into intro (before first h2) and sections (starting at each h2)
  const intro = [];
  const sections = [];
  let currentSection = null;

  for (const b of blocks) {
    if (b.type === "h2") {
      currentSection = { heading: b.text, items: [] };
      sections.push(currentSection);
    } else if (currentSection) {
      currentSection.items.push(b);
    } else {
      intro.push(b);
    }
  }

  return (
    <div className="font-Poppins bg-gray-50 min-h-screen flex flex-col">
      {topSlot}
      <Navbar />

      <main className="p-4 md:p-12 flex flex-col justify-center mt-16 max-w-5xl mx-auto w-full flex-grow">
        <div className="mb-8">
          <h1 className="p-4 md:p-6 text-2xl md:text-4xl mt-6 font-extrabold bg-black text-orange-500 shadow-orange-900/30 shadow-xl w-full rounded-xl text-center">
            {h1}
          </h1>
        </div>

        {intro.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 mb-8 space-y-4 text-gray-800 leading-relaxed">
            {intro.map((b, idx) => (
              <p key={idx}>{renderSegments(b.segs)}</p>
            ))}
          </div>
        )}

        <div className="space-y-8 mb-12">
          {sections.map((sec, sIdx) => (
            <section
              key={sIdx}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-4"
            >
              <h2 className="text-xl md:text-2xl font-bold text-orange-700 border-b border-orange-100 pb-3">
                {sec.heading}
              </h2>

              {sec.items.map((b, iIdx) => {
                if (b.type === "h3" || b.type === "h4") {
                  return (
                    <h3
                      key={iIdx}
                      className="text-lg md:text-xl font-semibold text-gray-900 pt-2"
                    >
                      {b.text}
                    </h3>
                  );
                }
                if (b.type === "p") {
                  return (
                    <p key={iIdx} className="text-gray-700 leading-relaxed">
                      {renderSegments(b.segs)}
                    </p>
                  );
                }
                if (b.type === "ul") {
                  return (
                    <ul
                      key={iIdx}
                      className="list-disc pl-6 space-y-1.5 text-gray-700"
                    >
                      {b.items.map((li, lIdx) => (
                        <li key={lIdx}>{renderSegments(li)}</li>
                      ))}
                    </ul>
                  );
                }
                if (b.type === "ol") {
                  return (
                    <ol
                      key={iIdx}
                      className="list-decimal pl-6 space-y-1.5 text-gray-700"
                    >
                      {b.items.map((li, lIdx) => (
                        <li key={lIdx}>{renderSegments(li)}</li>
                      ))}
                    </ol>
                  );
                }
                if (b.type === "table") {
                  return (
                    <div key={iIdx} className="overflow-x-auto my-3">
                      <table className="min-w-full bg-white border border-gray-200 rounded-lg overflow-hidden">
                        {b.rows.length > 0 && (
                          <thead className="bg-orange-50">
                            <tr>
                              {b.rows[0].map((cell, cIdx) => (
                                <th
                                  key={cIdx}
                                  className="border border-gray-200 py-2.5 px-4 text-left font-bold text-gray-900"
                                >
                                  {cell}
                                </th>
                              ))}
                            </tr>
                          </thead>
                        )}
                        <tbody>
                          {b.rows.slice(1).map((row, rIdx) => (
                            <tr key={rIdx} className="even:bg-gray-50/60">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className="border border-gray-200 py-2.5 px-4 text-gray-700 align-top"
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
                return null;
              })}
            </section>
          ))}
        </div>
      </main>

      <Footer1 />
      <Footer />
    </div>
  );
}
