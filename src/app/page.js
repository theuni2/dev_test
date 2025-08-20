// import React from "react";
// import Link from "next/link";
// import HousingSection from "@/components/HousingSection";
// import FeaturedSchemesSection from "@/components/FeaturedSchemesSection";

// export async function generateMetadata() {
//   return {
//     title: "Government Schemes & Affordable Housing – Delhi NCR",
//     description:
//       "Explore verified government schemes and affordable housing options in Delhi NCR. Compare home loans, schemes, and stay informed for smart decisions.",
//     keywords:
//       "government schemes, affordable housing, delhi ncr, home loans, india, ghaziabad, sarkari yojna, housing schemes",
//     openGraph: {
//       title: "Government Schemes & Affordable Housing – Delhi NCR",
//       description:
//         "Browse verified government schemes, housing plans, and home loan information in one place. Stay informed and take better decisions.",
//       url: "https://gharsahyog.com/", // ✅ Replace with your real domain
//       siteName: "Affordable Housing India",
//       images: [
//         {
//           url: "/ogimg.png",
//           width: 1200,
//           height: 630,
//           alt: "Government Schemes & Affordable Housing",
//         },
//       ],
//       type: "website",
//     },
//     twitter: {
//       card: "summary_large_image",
//       title: "Government Schemes & Affordable Housing – Delhi NCR",
//       description:
//         "Verified government schemes and affordable housing details – all in one place.",
//       images: ["/ogimg.png"],
//     },
//   };
// }
// const Page = () => {
//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Hero Section */}
//       <section className="bg-blue-900 text-white py-20 text-center px-4">
//         <div className="max-w-5xl mx-auto">
//           <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
//             Find Government Schemes & Affordable Housing in One Place
//           </h1>
//           <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto">
//             Discover verified government schemes and affordable home listings
//             across Delhi NCR and nearby regions.
//           </p>
//           <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
//             <Link
//               href="/government-schemes"
//               className="bg-white text-blue-900 px-6 py-3 rounded-md font-semibold hover:bg-blue-100 transition"
//             >
//               Explore Schemes
//             </Link>
//             <Link
//               href="/house"
//               className="bg-yellow-400 text-black px-6 py-3 rounded-md font-semibold hover:bg-yellow-300 transition"
//             >
//               Browse Housing
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* CTA */}
//       <FeaturedSchemesSection />
//       <section className="bg-green-100 max-w-7xl mx-auto py-12 rounded-2xl  h-[50vh] flex items-center flex-col justify-center text-center px-4">
//         <h2 className="text-2xl sm:text-3xl font-semibold mb-4 text-green-800">
//           Stay Informed. Make Smart Housing Decisions.
//         </h2>
//         <p className="text-green-700 mb-6 max-w-xl mx-auto">
//           All data is sourced from trusted government & public sources. We help
//           you make better decisions — without the noise.
//         </p>
//         <Link
//           href="/house"
//           className="bg-green-800 text-white px-6 py-3 rounded hover:bg-green-700 transition font-medium"
//         >
//           Start Exploring
//         </Link>
//       </section>
//       <HousingSection></HousingSection>
//       <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
//           <h3 className="text-xl font-semibold text-gray-800">
//             Top Loan Providers in Ghaziabad / NCR
//           </h3>
//           <Link
//             href="/loan-info"
//             className="text-blue-700 text-sm sm:text-base font-medium hover:underline"
//           >
//             Read More about loans →
//           </Link>
//         </div>

//         {/* Scrollable Table on Small Screens */}
//         <div className="w-full overflow-x-auto  ">
//           <table className="min-w-full text-sm text-left">
//             <thead className="bg-blue-100 text-gray-800">
//               <tr>
//                 <th className="px-4 py-3 border whitespace-nowrap">
//                   Bank / HFC
//                 </th>
//                 <th className="px-4 py-3 border whitespace-nowrap">
//                   Interest Rate
//                 </th>
//                 <th className="px-4 hidden md:table-cell py-3 border whitespace-nowrap">
//                   Processing Fees
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="text-gray-700 bg-white">
//               {[
//                 { bank: "HDFC Bank", rate: "8.70–9.75%", fee: "0.25%" },
//                 { bank: "SBI", rate: "8.40% onward", fee: "≤1.5%" },
//                 {
//                   bank: "PNB Housing Finance",
//                   rate: "8.50% onward",
//                   fee: "≤1%",
//                 },
//                 {
//                   bank: "ICICI / ICICI HFC",
//                   rate: "8.70% onward",
//                   fee: "₹3,000",
//                 },
//                 { bank: "LIC HFC", rate: "8.40–8.50%", fee: "0.25%" },
//               ].map((item, idx) => (
//                 <tr key={idx} className="hover:bg-gray-50 transition">
//                   <td className="px-4 py-3 border whitespace-nowrap">
//                     {item.bank}
//                   </td>
//                   <td className="px-4 py-3 border whitespace-nowrap">
//                     {item.rate}
//                   </td>
//                   <td className="px-4 py-3 hidden md:table-cell  border whitespace-nowrap">
//                     {item.fee}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         <p className="text-sm text-gray-500 mt-4 italic">
//           *Interest rates in Ghaziabad start at approximately 8.35–8.40%.
//         </p>
//       </section>
//     </div>
//   );
// };

// export default Page;

import React from "react";
import Link from "next/link";
import HousingSection from "@/components/HousingSection";
import FeaturedSchemesSection from "@/components/FeaturedSchemesSection";

export async function generateMetadata() {
  return {
    title: "सरकारी योजनाएँ & Affordable Housing – Delhi NCR",
    description:
      "सरकारी योजनाएँ और Affordable housing options खोजें – Delhi NCR में। Compare करें home loans, schemes और सही decision लें।",
    keywords:
      "सरकारी योजना, affordable housing, delhi ncr, home loans, ghaziabad, housing schemes india",
    openGraph: {
      title: "सरकारी योजनाएँ & Affordable Housing – Delhi NCR",
      description:
        "Verified सरकारी योजनाएँ, housing plans और home loan info – सब कुछ एक ही जगह। Stay updated, take better decisions.",
      url: "https://gharsahyog.com/",
      siteName: "Affordable Housing India",
      images: [
        {
          url: "/ogimg.png",
          width: 1200,
          height: 630,
          alt: "Government Schemes & Affordable Housing",
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "सरकारी योजनाएँ & Affordable Housing – Delhi NCR",
      description:
        "Verified सरकारी योजनाएँ और affordable housing details – सब एक ही जगह।",
      images: ["/ogimg.png"],
    },
  };
}

const Page = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20 text-center px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
            एक ही जगह पाएँ – सरकारी योजनाएँ और Affordable Housing Options
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto">
            Verified सरकारी योजनाएँ और Affordable घर के options ढूँढें –
            Delhi NCR और आसपास के क्षेत्रों में।
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/government-schemes"
              className="bg-white text-blue-900 px-6 py-3 rounded-md font-semibold hover:bg-blue-100 transition"
            >
              योजनाएँ देखें
            </Link>
            <Link
              href="/house"
              className="bg-yellow-400 text-black px-6 py-3 rounded-md font-semibold hover:bg-yellow-300 transition"
            >
              घर खोजें
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Schemes */}
      <FeaturedSchemesSection />

      {/* CTA */}
      <section className="bg-green-100 max-w-7xl mx-auto py-12 rounded-2xl h-[50vh] flex items-center flex-col justify-center text-center px-4">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4 text-green-800">
          सही जानकारी लें। स्मार्ट Housing Decision लें।
        </h2>
        <p className="text-green-700 mb-6 max-w-xl mx-auto">
          सारी जानकारी trusted government & public sources से ली गई है। 
          हम आपकी मदद करते हैं सही घर से जुड़े decisions लेने में – बिना extra confusion के।
        </p>
        <Link
          href="/house"
          className="bg-green-800 text-white px-6 py-3 rounded hover:bg-green-700 transition font-medium"
        >
          शुरू करें
        </Link>
      </section>

      <HousingSection />

      {/* Loan Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
          <h3 className="text-xl font-semibold text-gray-800">
            टॉप Loan Providers – Ghaziabad / NCR
          </h3>
          <Link
            href="/loan-info"
            className="text-blue-700 text-sm sm:text-base font-medium hover:underline"
          >
            Loan Details पढ़ें →
          </Link>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-blue-100 text-gray-800">
              <tr>
                <th className="px-4 py-3 border whitespace-nowrap">
                  Bank / HFC
                </th>
                <th className="px-4 py-3 border whitespace-nowrap">
                  ब्याज दर (Interest Rate)
                </th>
                <th className="px-4 hidden md:table-cell py-3 border whitespace-nowrap">
                  प्रोसेसिंग फीस
                </th>
              </tr>
            </thead>
            <tbody className="text-gray-700 bg-white">
              {[
                { bank: "HDFC Bank", rate: "8.70–9.75%", fee: "0.25%" },
                { bank: "SBI", rate: "8.40% onward", fee: "≤1.5%" },
                {
                  bank: "PNB Housing Finance",
                  rate: "8.50% onward",
                  fee: "≤1%",
                },
                {
                  bank: "ICICI / ICICI HFC",
                  rate: "8.70% onward",
                  fee: "₹3,000",
                },
                { bank: "LIC HFC", rate: "8.40–8.50%", fee: "0.25%" },
              ].map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 border whitespace-nowrap">
                    {item.bank}
                  </td>
                  <td className="px-4 py-3 border whitespace-nowrap">
                    {item.rate}
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell border whitespace-nowrap">
                    {item.fee}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm text-gray-500 mt-4 italic">
          *ग़ाज़ियाबाद में Interest Rates लगभग 8.35–8.40% से शुरू होते हैं।
        </p>
      </section>
    </div>
  );
};

export default Page;
