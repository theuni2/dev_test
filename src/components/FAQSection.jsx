// "use client";
// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ChevronDown, ChevronUp } from "lucide-react";

// const faqs = [
//   {
//     question: "What is the minimum credit score needed for a home loan?",
//     answer:
//       "Most banks in Delhi NCR prefer a credit score of 700 or above. Lower scores may still qualify but with higher interest rates.",
//   },
//   {
//     question: "How much home loan can I get on a ₹50,000 monthly salary?",
//     answer:
//       "You may get 25–30x your monthly salary depending on existing debts, typically ₹12–15 Lakhs. Final amount depends on the bank's eligibility norms.",
//   },
//   {
//     question: "Which banks offer the lowest interest in Ghaziabad?",
//     answer:
//       "Currently, SBI and LIC Housing offer competitive rates starting from 8.40%, with low processing fees. Rates change frequently.",
//   },
//   {
//     question: "Can I get 90% of the property value as loan?",
//     answer:
//       "Yes, under PMAY or for properties under ₹30 Lakhs, some banks allow up to 90% LTV. Otherwise, 75–80% is standard.",
//   },
//   {
//     question: "What documents are needed for a home loan?",
//     answer:
//       "PAN, Aadhaar, income proof (ITR/salary slips), bank statements, property papers, and photographs are commonly required.",
//   },
//   {
//     question: "What is the loan tenure available?",
//     answer:
//       "Home loan tenure can go up to 30 years depending on your age, income, and repayment capacity.",
//   },
//   {
//     question: "Is PMAY scheme applicable in Ghaziabad?",
//     answer:
//       "Yes, Ghaziabad is covered under PMAY Urban. You can avail CLSS benefits if eligible.",
//   },
//   {
//     question: "Can I transfer my home loan to another bank?",
//     answer:
//       "Yes, most banks allow balance transfer if your repayment track is clean. You may also get top-up options.",
//   },
// ];

// const FAQSection = () => {
//   const [openIndex, setOpenIndex] = useState(null);

//   const toggle = (index) => setOpenIndex(openIndex === index ? null : index);

//   return (
//     <section className="bg-white px-4 py-10 sm:px-6 lg:px-8 rounded-lg shadow">
//       <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">
//         Frequently Asked Questions
//       </h2>

//       <div className="space-y-4 max-w-3xl mx-auto">
//         {faqs.map((faq, index) => (
//           <div
//             key={index}
//             className="bg-blue-50 rounded-xl shadow-sm px-4 py-3 transition-all duration-200"
//           >
//             <button
//               onClick={() => toggle(index)}
//               className="flex w-full justify-between items-center text-left text-blue-900 font-medium text-base sm:text-lg"
//             >
//               <span>{faq.question}</span>
//               {openIndex === index ? (
//                 <ChevronUp className="w-5 h-5 text-blue-700" />
//               ) : (
//                 <ChevronDown className="w-5 h-5 text-blue-700" />
//               )}
//             </button>

//             <AnimatePresence initial={false}>
//               {openIndex === index && (
//                 <motion.div
//                   key="content"
//                   initial={{ opacity: 0, height: 0 }}
//                   animate={{ opacity: 1, height: "auto" }}
//                   exit={{ opacity: 0, height: 0 }}
//                   transition={{ duration: 0.3 }}
//                   className="overflow-hidden text-sm text-blue-800 mt-3 leading-relaxed"
//                 >
//                   {faq.answer}
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default FAQSection;





"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "होम लोन के लिए न्यूनतम क्रेडिट स्कोर कितना होना चाहिए? (Minimum Credit Score)",
    answer:
      "दिल्ली-एनसीआर की ज्यादातर बैंक 700+ क्रेडिट स्कोर को प्राथमिकता देती हैं। कम स्कोर पर भी लोन मिल सकता है लेकिन ब्याज दर ज़्यादा होगी।",
  },
  {
    question: "₹50,000 मासिक सैलरी पर कितना होम लोन मिलेगा?",
    answer:
      "आमतौर पर बैंक 25–30 गुना मासिक सैलरी तक लोन देते हैं, यानी लगभग ₹12–15 लाख। अंतिम राशि बैंक की पात्रता शर्तों पर निर्भर करती है।",
  },
  {
    question: "गाज़ियाबाद में सबसे कम ब्याज कौन सी बैंक देती है?",
    answer:
      "इस समय SBI और LIC Housing लगभग 8.40% से ब्याज दर शुरू करती हैं और प्रोसेसिंग शुल्क भी कम है। दरें समय-समय पर बदलती रहती हैं।",
  },
  {
    question: "क्या प्रॉपर्टी वैल्यू का 90% तक लोन मिल सकता है?",
    answer:
      "हाँ, PMAY या ₹30 लाख तक की प्रॉपर्टी पर कुछ बैंक 90% तक LTV देते हैं। सामान्य स्थिति में 75–80% मिलता है।",
  },
  {
    question: "होम लोन के लिए कौन-कौन से दस्तावेज़ चाहिए? (Documents Required)",
    answer:
      "पैन, आधार, आय प्रमाण (ITR/सैलरी स्लिप), बैंक स्टेटमेंट, प्रॉपर्टी पेपर्स और फोटोग्राफ्स आमतौर पर ज़रूरी होते हैं।",
  },
  {
    question: "लोन की अधिकतम अवधि (Tenure) कितनी होती है?",
    answer:
      "होम लोन अवधि अधिकतम 30 साल तक हो सकती है। यह आपकी उम्र, आय और पुनर्भुगतान क्षमता पर निर्भर करती है।",
  },
  {
    question: "क्या PMAY योजना गाज़ियाबाद में लागू है?",
    answer:
      "हाँ, गाज़ियाबाद PMAY Urban के अंतर्गत आता है। पात्र होने पर आप CLSS लाभ ले सकते हैं।",
  },
  {
    question: "क्या मैं अपना होम लोन किसी और बैंक में ट्रांसफर कर सकता हूँ?",
    answer:
      "हाँ, अधिकांश बैंक बैलेंस ट्रांसफर की सुविधा देते हैं, बशर्ते आपकी पुनर्भुगतान हिस्ट्री साफ़ हो। साथ ही टॉप-अप विकल्प भी मिल सकते हैं।",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => setOpenIndex(openIndex === index ? null : index);

  return (
    <section className="bg-white px-4 py-10 sm:px-6 lg:px-8 rounded-lg shadow">
      <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">
        अक्सर पूछे जाने वाले प्रश्न (Frequently Asked Questions)
      </h2>

      <div className="space-y-4 max-w-3xl mx-auto">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-blue-50 rounded-xl shadow-sm px-4 py-3 transition-all duration-200"
          >
            <button
              onClick={() => toggle(index)}
              className="flex w-full justify-between items-center text-left text-blue-900 font-medium text-base sm:text-lg"
            >
              <span>{faq.question}</span>
              {openIndex === index ? (
                <ChevronUp className="w-5 h-5 text-blue-700" />
              ) : (
                <ChevronDown className="w-5 h-5 text-blue-700" />
              )}
            </button>

            <AnimatePresence initial={false}>
              {openIndex === index && (
                <motion.div
                  key="content"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden text-sm text-blue-800 mt-3 leading-relaxed"
                >
                  {faq.answer}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
