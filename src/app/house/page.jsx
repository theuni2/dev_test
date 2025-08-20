// import React from "react";
// import HousingComp from "../../components/housingComp";
// export async function generateMetadata() {
//   return {
//     title: "Affordable Flats & Houses in Ghaziabad & Delhi NCR | Govt Schemes",
//     description:
//       "Browse verified listings of flats and housing under government schemes in Ghaziabad & Delhi NCR. Apply filters, compare options, and find your dream home today.",
//     keywords: [
//       "flats in Ghaziabad",
//       "housing Delhi NCR",
//       "government housing schemes",
//       "affordable flats",
//       "home listings India",
//     ],
//     authors: [{ name: "Govt Schemes Portal", url: "https://gharsahyog.com/" }],
//     openGraph: {
//       title: "Explore Affordable Housing in Ghaziabad & Delhi NCR",
//       description:
//         "Verified home listings with filters and price ranges. Discover housing schemes and best buy options under ₹50L and ₹1Cr.",
//       url: "https://gharsahyog.com/house",
//       siteName: "Govt Schemes Portal",
//       images: [
//         {
//           url: "https://gharsahyog.com/ogimg.png",
//           width: 1200,
//           height: 630,
//           alt: "Flats & Houses Listings - Govt Schemes",
//         },
//       ],
//       locale: "en-IN",
//       type: "website",
//     },
//     twitter: {
//       card: "summary_large_image",
//       title: "Flats & Homes in Ghaziabad | Govt Schemes Portal",
//       description:
//         "Search and filter government-supported housing listings in NCR. Buy your dream home with ease.",
//       images: ["https://gharsahyog.com/ogimg.jpg"],
//     },
//     robots: {
//       index: true,
//       follow: true,
//     },
//     alternates: {
//       canonical: "https://gharsahyog.com/house",
//     },
//   };
// }
// const HousingPage = () => {
//   return (
//     <>
//       <HousingComp />
//     </>
//   );
// };

// export default HousingPage;


import React from "react";
import HousingComp from "../../components/housingComp";

export async function GenerateMetadata() {
  return {
    title:
      "सस्ते फ्लैट्स और घर गाज़ियाबाद व दिल्ली NCR में | Affordable Housing & Govt Schemes",
    description:
      "गाज़ियाबाद और दिल्ली NCR में सरकार समर्थित स्कीम्स के अंतर्गत उपलब्ध फ्लैट्स और हाउसिंग विकल्प। Verified listings ब्राउज़ करें, फ़िल्टर लगाएँ और अपने सपनों का घर चुनें।",
    keywords: [
      "सस्ते फ्लैट्स गाज़ियाबाद",
      "दिल्ली एनसीआर हाउसिंग",
      "सरकारी हाउसिंग स्कीम",
      "Affordable flats India",
      "home listings Ghaziabad Delhi",
    ],
    authors: [{ name: "Ghar Sahyog Portal", url: "https://gharsahyog.com/" }],
    openGraph: {
      title: "Explore Affordable Housing | गाज़ियाबाद व दिल्ली NCR",
      description:
        "Verified घरों की लिस्टिंग, फ़िल्टर और प्राइस रेंज के साथ। ₹50 लाख और ₹1 करोड़ तक की हाउसिंग स्कीम्स खोजें।",
      url: "https://gharsahyog.com/house",
      siteName: "Ghar Sahyog Portal",
      images: [
        {
          url: "https://gharsahyog.com/ogimg.png",
          width: 1200,
          height: 630,
          alt: "Flats & Houses Listings - Govt Schemes Portal",
        },
      ],
      locale: "hi-IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Flats & Homes | गाज़ियाबाद हाउसिंग स्कीम्स",
      description:
        "NCR में सरकारी सहायता प्राप्त हाउसिंग लिस्टिंग्स। फ़िल्टर लगाएँ और आसानी से घर खरीदें।",
      images: ["https://gharsahyog.com/ogimg.jpg"],
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: "https://gharsahyog.com/house",
    },
  };
}

const HousingPage = () => {
  return (
    <>
      <HousingComp />
    </>
  );
};

export default HousingPage;
