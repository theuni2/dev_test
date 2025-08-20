// import React from "react";
// import { CheckCircle } from "lucide-react";

// const steps = [
//   {
//     title: "Research & Compare Lenders",
//     detail:
//       "Start by exploring interest rates, processing fees, and loan terms offered by various banks or NBFCs. Compare options online or via agents in Ghaziabad/Delhi NCR.",
//   },
//   {
//     title: "Check Eligibility & Credit Score",
//     detail:
//       "Most banks require a minimum credit score of 700+. Use online eligibility calculators to estimate loan amount based on income and existing EMIs.",
//   },
//   {
//     title: "Submit Application & Documents",
//     detail:
//       "Submit the filled loan form along with ID/address proof, income documents, and property details. Both salaried and self-employed applicants have different document needs.",
//   },
//   {
//     title: "Processing & Verification",
//     detail:
//       "The bank will verify your documents, income, and property status. This involves credit bureau checks, internal risk profiling, and in some cases, physical verification.",
//   },
//   {
//     title: "Loan Sanction",
//     detail:
//       "If approved, you’ll receive a sanction letter with the eligible amount, interest rate, EMI, and conditions. This is valid for a limited time.",
//   },
//   {
//     title: "Legal & Technical Check",
//     detail:
//       "Banks conduct a legal check on ownership documents and a technical evaluation of the property to verify construction, approvals, and market value.",
//   },
//   {
//     title: "Agreement & Disbursement",
//     detail:
//       "Sign the final agreement. The loan amount is disbursed either in full or in stages (for under-construction properties) to the seller/developer.",
//   },
// ];

// const LoanInfo = () => (
//   <section className="bg-white px-4 py-10 sm:px-6 lg:px-8 rounded-lg shadow mb-10">
//     <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">
//       Home Loan Application Process
//     </h2>

//     <div className="space-y-6 max-w-3xl mx-auto">
//       {steps.map((step, i) => (
//         <div
//           key={i}
//           className="bg-blue-50 rounded-md p-4 flex flex-col sm:flex-row gap-4 items-start shadow-sm"
//         >
//           <div className="text-blue-700 mt-1">
//             <CheckCircle className="w-6 h-6" />
//           </div>
//           <div>
//             <h3 className="font-semibold text-blue-900 text-lg">
//               Step {i + 1}: {step.title}
//             </h3>
//             <p className="text-sm text-gray-700 mt-1">{step.detail}</p>
//           </div>
//         </div>
//       ))}
//     </div>

//     <p className="mt-8 text-center text-sm text-gray-600">
//       * Typical processing time is 15–30 days in Ghaziabad and Delhi NCR.
//     </p>
//   </section>
// );

// export default LoanInfo;


import React from "react";
import { CheckCircle } from "lucide-react";

const steps = [
  {
    title: "लोनदाताओं की तुलना करें (Research & Compare Lenders)",
    detail:
      "सबसे पहले अलग-अलग Banks और NBFCs द्वारा दिए जा रहे Interest Rates, Processing Fees और Loan Terms की जानकारी लें। गाज़ियाबाद/दिल्ली NCR में Online या Agents की मदद से Options Compare करें।",
  },
  {
    title: "Eligibility और Credit Score चेक करें",
    detail:
      "ज़्यादातर Banks को कम से कम 700+ का Credit Score चाहिए। Online Eligibility Calculators से अपनी Income और Existing EMIs के आधार पर Loan Amount का अंदाज़ा लगाएँ।",
  },
  {
    title: "Application और Documents जमा करें",
    detail:
      "Loan Form भरकर ID/Address Proof, Income Documents और Property Details के साथ जमा करें। Salaried और Self-Employed Applicants के लिए अलग-अलग Documents की आवश्यकता होती है।",
  },
  {
    title: "Processing और Verification",
    detail:
      "Bank आपके Documents, Income और Property Status Verify करेगा। इसमें Credit Bureau Checks, Internal Risk Profiling और कुछ मामलों में Physical Verification शामिल है।",
  },
  {
    title: "Loan Sanction",
    detail:
      "Approval के बाद Bank आपको Sanction Letter देगा जिसमें Loan Amount, Interest Rate, EMI और Conditions होंगी। यह Letter Limited Time के लिए Valid होता है।",
  },
  {
    title: "Legal और Technical Check",
    detail:
      "Bank Ownership Documents की Legal Checking करता है और Property की Technical Evaluation करता है — Construction, Approvals और Market Value Verify करने के लिए।",
  },
  {
    title: "Agreement और Disbursement",
    detail:
      "Final Agreement पर Sign करने के बाद Loan Amount Disburse किया जाता है। Under-Construction Property के मामले में यह Stages में भी हो सकता है।",
  },
];

const LoanInfo = () => (
  <section className="bg-white px-4 py-10 sm:px-6 lg:px-8 rounded-lg shadow mb-10">
    <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">
      होम लोन आवेदन प्रक्रिया (Home Loan Application Process)
    </h2>

    <div className="space-y-6 max-w-3xl mx-auto">
      {steps.map((step, i) => (
        <div
          key={i}
          className="bg-blue-50 rounded-md p-4 flex flex-col sm:flex-row gap-4 items-start shadow-sm"
        >
          <div className="text-blue-700 mt-1">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-blue-900 text-lg">
              स्टेप {i + 1}: {step.title}
            </h3>
            <p className="text-sm text-gray-700 mt-1">{step.detail}</p>
          </div>
        </div>
      ))}
    </div>

    <p className="mt-8 text-center text-sm text-gray-600">
      * सामान्यतः Processing Time गाज़ियाबाद और दिल्ली NCR में 15–30 दिन होता है।
    </p>
  </section>
);

export default LoanInfo;
