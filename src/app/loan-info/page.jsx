// import React from "react";
// import LoanHero from "@/components/LoanHero";
// import LoanInfo from "@/components/LoanInfo";
// import BestBanks from "@/components/BestBanks";
// import FAQSection from "@/components/FAQSection";
// import DocumentsChecklist from "@/components/DocumentsChecklist";

// export async function generateMetadata() {
//   return {
//     title:
//       "Home Loan Info & Best Banks in Ghaziabad & Delhi NCR | Govt Schemes",
//     description:
//       "Explore the complete home loan process, required documents, best bank options, and FAQs tailored for Ghaziabad and Delhi NCR residents.",
//     keywords: [
//       "home loan Ghaziabad",
//       "home loan Delhi NCR",
//       "housing loan India",
//       "best home loan banks",
//       "loan documents checklist",
//       "loan eligibility",
//     ],
//     authors: [{ name: "Govt Schemes Portal", url: "https://gharsahyog.com/" }],
//     openGraph: {
//       title: "Home Loan Info & Best Banks in Ghaziabad & Delhi NCR",
//       description:
//         "Get expert guidance on the loan process, compare top bank interest rates, and prepare required documents — all for NCR residents.",
//       url: "https://gharsahyog.com/loan-info",
//       siteName: "Govt Schemes Portal",
//       images: [
//         {
//           url: "https://gharsahyog.com/ogimg.jpg",
//           width: 1200,
//           height: 630,
//           alt: "Home Loan Process & Banks - Govt Schemes Portal",
//         },
//       ],
//       locale: "en-IN",
//       type: "website",
//     },
//     twitter: {
//       card: "summary_large_image",
//       title: "Home Loan Guide - Delhi NCR & Ghaziabad",
//       description:
//         "Understand the home loan process, compare rates, and access the document checklist in one place.",
//       images: ["https://gharsahyog.com/ogimg.png"],
//     },
//     robots: {
//       index: true,
//       follow: true,
//     },
//     alternates: {
//       canonical: "https://gharsahyog.com/loan-info",
//     },
//   };
// }

// const LoanInfoPage = () => {
//   return (
//     <main className="bg-gray-50 min-h-screen">
//       <LoanHero />
//       <section className="max-w-5xl mx-auto px-4 py-10 space-y-10">
//         <LoanInfo />
//         <BestBanks />
//         <DocumentsChecklist />
//         <FAQSection />
//       </section>
//     </main>
//   );
// };

// export default LoanInfoPage;


import React from "react";
import LoanHero from "@/components/LoanHero";
import LoanInfo from "@/components/LoanInfo";
import BestBanks from "@/components/BestBanks";
import FAQSection from "@/components/FAQSection";
import DocumentsChecklist from "@/components/DocumentsChecklist";

export async function generateMetadata() {
  return {
    title:
      "होम लोन जानकारी & Best Banks – गाज़ियाबाद और Delhi NCR | सरकारी योजनाएँ",
    description:
      "पूरी होम लोन प्रक्रिया, ज़रूरी दस्तावेज़, Best Banks और FAQs जानें – खास तौर पर गाज़ियाबाद और Delhi NCR निवासियों के लिए।",
    keywords: [
      "होम लोन गाज़ियाबाद",
      "होम लोन Delhi NCR",
      "Housing Loan India",
      "Best Home Loan Banks",
      "Loan Documents Checklist",
      "Loan Eligibility",
    ],
    authors: [{ name: "Govt Schemes Portal", url: "https://gharsahyog.com/" }],
    openGraph: {
      title: "होम लोन जानकारी & Best Banks – गाज़ियाबाद और Delhi NCR",
      description:
        "Loan Process समझें, Top Banks के Interest Rates Compare करें और ज़रूरी Documents की Checklist पाएँ – सब कुछ NCR Residents के लिए।",
      url: "https://gharsahyog.com/loan-info",
      siteName: "Govt Schemes Portal",
      images: [
        {
          url: "https://gharsahyog.com/ogimg.jpg",
          width: 1200,
          height: 630,
          alt: "Home Loan Process & Banks - Govt Schemes Portal",
        },
      ],
      locale: "hi-IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Home Loan Guide - Delhi NCR & गाज़ियाबाद",
      description:
        "होम लोन प्रक्रिया समझें, Best Rates Compare करें और Documents Checklist यहाँ पाएँ।",
      images: ["https://gharsahyog.com/ogimg.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: "https://gharsahyog.com/loan-info",
    },
  };
}

const LoanInfoPage = () => {
  return (
    <main className="bg-gray-50 min-h-screen">
      <LoanHero />
      <section className="max-w-5xl mx-auto px-4 py-10 space-y-10">
        {/* हिंदी + English sections */}
        <LoanInfo /> {/* होम लोन प्रक्रिया (Loan Process) */}
        <BestBanks /> {/* बेहतरीन बैंक विकल्प (Best Banks) */}
        <DocumentsChecklist /> {/* ज़रूरी दस्तावेज़ Checklist */}
        <FAQSection /> {/* अक्सर पूछे जाने वाले सवाल (FAQs) */}
      </section>
    </main>
  );
};

export default LoanInfoPage;
