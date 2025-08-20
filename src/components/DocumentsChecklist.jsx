// import React from "react";

// const documents = [
//   "Aadhaar & PAN Card (ID Proof)",
//   "Latest 6 months' bank statements",
//   "3 years' ITR (for self-employed) or Salary Slips (for salaried)",
//   "Property documents (agreement, NOC, etc.)",
//   "Photographs",
//   "Loan application form",
// ];

// const DocumentsChecklist = () => (
//   <section className="bg-white p-6 rounded-lg shadow">
//     <h2 className="text-2xl font-bold mb-4">Documents Required</h2>
//     <ul className="list-disc list-inside space-y-2 text-gray-700">
//       {documents.map((doc, idx) => (
//         <li key={idx}>{doc}</li>
//       ))}
//     </ul>
//   </section>
// );

// export default DocumentsChecklist;

import React from "react";

const documents = [
  "आधार और पैन कार्ड (पहचान प्रमाण)",
  "पिछले 6 महीने के बैंक स्टेटमेंट",
  "3 साल का ITR (स्वरोजगार वालों के लिए) या सैलरी स्लिप्स (नौकरीपेशा वालों के लिए)",
  "प्रॉपर्टी दस्तावेज़ (एग्रीमेंट, NOC आदि)",
  "फोटोग्राफ्स",
  "लोन आवेदन फॉर्म",
];

const DocumentsChecklist = () => (
  <section className="bg-white p-6 rounded-lg shadow">
    <h2 className="text-2xl font-bold mb-4">आवश्यक दस्तावेज़</h2>
    <ul className="list-disc list-inside space-y-2 text-gray-700">
      {documents.map((doc, idx) => (
        <li key={idx}>{doc}</li>
      ))}
    </ul>
  </section>
);

export default DocumentsChecklist;
