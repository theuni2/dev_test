// import Link from "next/link";
// import React from "react";
// import { data } from "./data";

// export const metadata = {
//   title: "Government Schemes in India - Housing, Finance & More",
//   description:
//     "Explore various government schemes including housing, subsidies, and financial aid. Find eligibility, benefits, and application details all in one place.",
//   keywords: [
//     "Government Schemes",
//     "Housing Scheme India",
//     "PMAY",
//     "Subsidy",
//     "Financial Aid",
//     "Yojana",
//     "Government Benefits",
//     "Free Government Services",
//     "Indian Schemes",
//   ],
//   openGraph: {
//     title: "Government Schemes Portal - Housing, Finance, Yojanas",
//     description:
//       "Browse verified information about Indian government schemes, eligibility, and benefits. All in one trusted place.",
//     url: "https://gharsahyog.com/government-schemes",
//     siteName: "Gov Schemes Portal",
//     images: [
//       {
//         url: "https://gharsahyog.com/ogimg.png", // Add a real image URL
//         width: 1200,
//         height: 630,
//         alt: "Government Schemes",
//       },
//     ],
//     type: "website",
//   },
// };

// // List of random light background colors
// const bgColors = [
//   "bg-red-100/60 hover:bg-red-200 border-red-200 hover:border-red-300",
//   "bg-blue-100/60 hover:bg-blue-200 border-blue-200 hover:border-blue-300",
//   "bg-green-100/60 hover:bg-green-200 border-green-200 hover:border-green-300",
//   "bg-yellow-100/60 hover:bg-yellow-200 border-yellow-200 hover:border-yellow-300",
//   "bg-purple-100/60 hover:bg-purple-200 border-purple-200 hover:border-purple-300",
//   "bg-pink-100/60 hover:bg-pink-200 border-pink-200 hover:border-pink-300",
//   "bg-orange-100/60 hover:bg-orange-200 border-orange-200 hover:border-orange-300",
//   "bg-teal-100/60 hover:bg-teal-200 border-teal-200 hover:border-teal-300",
//   "bg-indigo-100/60 hover:bg-indigo-200 border-indigo-200 hover:border-indigo-300",
//   "bg-emerald-100/60 hover:bg-emerald-200 border-emerald-200 hover:border-emerald-300",
// ];

// const Page = () => {
//   return (
//     <>
//       <section className="bg-blue-900 text-white py-16 text-center">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6">
//           <h1 className="text-3xl sm:text-5xl font-bold mb-6 leading-tight">
//             Explore Government Schemes
//           </h1>
//           <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto">
//             Browse verified government housing and financial assistance schemes.
//             Click on any scheme to view full details and eligibility
//             information.
//           </p>
//           <p className="text-sm text-blue-200 mt-10 max-w-3xl mx-auto italic">
//             <strong>Disclaimer:</strong> The information provided on this page
//             has been compiled from various publicly available government and
//             third-party sources. While we strive to keep it up-to-date and
//             accurate, the actual details, availability, and terms of these
//             schemes may change over time. We recommend verifying with official
//             government portals or authorized channels before making any
//             financial or legal decisions.
//           </p>
//         </div>
//       </section>

//       <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
//           {data.map((item, index) => {
//             const colorClasses = bgColors[index % bgColors.length];
//             return (
//               <Link
//                 key={index}
//                 href={`/government-schemes/${item.id}`}
//                 className={`w-full min-h-[60px] h-full p-4 md:py-8 rounded-md border transition-all duration-300 shadow-sm text-sm ${colorClasses}`}
//               >
//                 <p className="font-semibold text-lg text-center m-0">
//                   {item.title}
//                 </p>
//               </Link>
//             );
//           })}
//         </div>
//       </section>
//     </>
//   );
// };

// export default Page;


import Link from "next/link";
import React from "react";
import { data } from "./data";

export const metadata = {
  title: "Government Schemes in India - Housing, Finance & More",
  description:
    "Explore various government schemes including housing, subsidies, and financial aid. Find eligibility, benefits, and application details all in one place.",
  keywords: [
    "Government Schemes",
    "Housing Scheme India",
    "PMAY",
    "Subsidy",
    "Financial Aid",
    "Yojana",
    "Government Benefits",
    "Free Government Services",
    "Indian Schemes",
  ],
  openGraph: {
    title: "Government Schemes Portal - Housing, Finance, Yojanas",
    description:
      "Browse verified information about Indian government schemes, eligibility, and benefits. All in one trusted place.",
    url: "https://gharsahyog.com/government-schemes",
    siteName: "Gov Schemes Portal",
    images: [
      {
        url: "https://gharsahyog.com/ogimg.png",
        width: 1200,
        height: 630,
        alt: "Government Schemes",
      },
    ],
    type: "website",
  },
};

// Light pastel background colors
const bgColors = [
  "bg-red-100/60 hover:bg-red-200 border-red-200 hover:border-red-300",
  "bg-blue-100/60 hover:bg-blue-200 border-blue-200 hover:border-blue-300",
  "bg-green-100/60 hover:bg-green-200 border-green-200 hover:border-green-300",
  "bg-yellow-100/60 hover:bg-yellow-200 border-yellow-200 hover:border-yellow-300",
  "bg-purple-100/60 hover:bg-purple-200 border-purple-200 hover:border-purple-300",
  "bg-pink-100/60 hover:bg-pink-200 border-pink-200 hover:border-pink-300",
  "bg-orange-100/60 hover:bg-orange-200 border-orange-200 hover:border-orange-300",
  "bg-teal-100/60 hover:bg-teal-200 border-teal-200 hover:border-teal-300",
  "bg-indigo-100/60 hover:bg-indigo-200 border-indigo-200 hover:border-indigo-300",
  "bg-emerald-100/60 hover:bg-emerald-200 border-emerald-200 hover:border-emerald-300",
];

const Page = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-5xl font-bold mb-6 leading-tight">
            Explore Government Schemes <br />
            <span className="text-blue-200 text-2xl sm:text-3xl font-medium">
              सरकारी योजनाओं का अन्वेषण करें
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto">
            Browse verified housing and financial assistance schemes. 
            <br />
            आवास और वित्तीय सहायता से जुड़ी सत्यापित योजनाएँ देखें।
          </p>
        </div>
      </section>

      {/* Scheme Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-8 text-center text-blue-900">
          Available Schemes | उपलब्ध योजनाएँ
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.map((item, index) => {
            const colorClasses = bgColors[index % bgColors.length];
            return (
              <Link
                key={index}
                href={`/government-schemes/${item.id}`}
                className={`w-full min-h-[80px] h-full flex items-center justify-center text-center p-6 rounded-lg border transition-all duration-300 shadow-sm text-base font-medium ${colorClasses}`}
              >
                {item.title}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-gray-50 border-t border-gray-200 py-8 px-6">
        <div className="max-w-5xl mx-auto text-center text-gray-600 text-sm leading-relaxed">
          <strong>Disclaimer | अस्वीकरण:</strong> The information provided on
          this page has been compiled from publicly available government and
          third-party sources. While we strive for accuracy, scheme details may
          change. कृपया किसी भी वित्तीय या कानूनी निर्णय से पहले आधिकारिक
          सरकारी पोर्टल से जानकारी की पुष्टि करें।
        </div>
      </section>
    </>
  );
};

export default Page;
