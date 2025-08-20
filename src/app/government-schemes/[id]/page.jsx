// app/government-schemes/[id]/page.tsx
import { data } from "@/app/government-schemes/data.js";
import { ArrowRight } from "lucide-react";
import React from "react";

export async function generateStaticParams() {
  return data.map((scheme) => ({ id: scheme.id }));
}

export default function Page({ params }) {
  const scheme = data.find((s) => s.id === params.id);

  if (!scheme) {
    return (
      <div className="text-center min-h-100 mt-10 flex items-center justify-center">
        404 Not Found
      </div>
    );
  }

  return (
    <>
      <section className="bg-blue-900 text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-5xl font-bold mb-6 leading-tight">
            {scheme.title}
          </h1>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-10 space-y-10">
        {scheme.content.map((item, index) => (
          <main key={index} className="w-full h-full p-2 md:p-4 mb-4">
            <h2 className="text-3xl text-center md:text-start font-bold text-blue-900 mb-6">
              {item.title}
            </h2>
            {item.type === "text" && (
              <p className="text-center md:text-start">{item.content}</p>
            )}
            {item.type === "list" && (
              <ul>
                {item.content.map((li, i) => (
                  <li key={i} className="flex items-start gap-1 mb-1">
                    <ArrowRight className="w-4 h-4 mt-1 mr-1 text-blue-900" />
                    <span className="flex-1">{li}</span>
                  </li>
                ))}
              </ul>
            )}
          </main>
        ))}
        <div className="mt-10">
          <p className="text-sm text-gray-600 text-center">
            Note: This guide provides general information about various
            government housing schemes. Always verify current details,
            eligibility criteria, and deadlines from official sources before
            applying. Scheme details may change based on government
            notifications and updates.
          </p>
        </div>
      </section>
    </>
  );
}
