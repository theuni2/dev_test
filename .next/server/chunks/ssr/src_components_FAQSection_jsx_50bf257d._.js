module.exports = {

"[project]/src/components/FAQSection.jsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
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
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-up.js [app-ssr] (ecmascript) <export default as ChevronUp>");
"use client";
;
;
;
;
const faqs = [
    {
        question: "होम लोन के लिए न्यूनतम क्रेडिट स्कोर कितना होना चाहिए? (Minimum Credit Score)",
        answer: "दिल्ली-एनसीआर की ज्यादातर बैंक 700+ क्रेडिट स्कोर को प्राथमिकता देती हैं। कम स्कोर पर भी लोन मिल सकता है लेकिन ब्याज दर ज़्यादा होगी।"
    },
    {
        question: "₹50,000 मासिक सैलरी पर कितना होम लोन मिलेगा?",
        answer: "आमतौर पर बैंक 25–30 गुना मासिक सैलरी तक लोन देते हैं, यानी लगभग ₹12–15 लाख। अंतिम राशि बैंक की पात्रता शर्तों पर निर्भर करती है।"
    },
    {
        question: "गाज़ियाबाद में सबसे कम ब्याज कौन सी बैंक देती है?",
        answer: "इस समय SBI और LIC Housing लगभग 8.40% से ब्याज दर शुरू करती हैं और प्रोसेसिंग शुल्क भी कम है। दरें समय-समय पर बदलती रहती हैं।"
    },
    {
        question: "क्या प्रॉपर्टी वैल्यू का 90% तक लोन मिल सकता है?",
        answer: "हाँ, PMAY या ₹30 लाख तक की प्रॉपर्टी पर कुछ बैंक 90% तक LTV देते हैं। सामान्य स्थिति में 75–80% मिलता है।"
    },
    {
        question: "होम लोन के लिए कौन-कौन से दस्तावेज़ चाहिए? (Documents Required)",
        answer: "पैन, आधार, आय प्रमाण (ITR/सैलरी स्लिप), बैंक स्टेटमेंट, प्रॉपर्टी पेपर्स और फोटोग्राफ्स आमतौर पर ज़रूरी होते हैं।"
    },
    {
        question: "लोन की अधिकतम अवधि (Tenure) कितनी होती है?",
        answer: "होम लोन अवधि अधिकतम 30 साल तक हो सकती है। यह आपकी उम्र, आय और पुनर्भुगतान क्षमता पर निर्भर करती है।"
    },
    {
        question: "क्या PMAY योजना गाज़ियाबाद में लागू है?",
        answer: "हाँ, गाज़ियाबाद PMAY Urban के अंतर्गत आता है। पात्र होने पर आप CLSS लाभ ले सकते हैं।"
    },
    {
        question: "क्या मैं अपना होम लोन किसी और बैंक में ट्रांसफर कर सकता हूँ?",
        answer: "हाँ, अधिकांश बैंक बैलेंस ट्रांसफर की सुविधा देते हैं, बशर्ते आपकी पुनर्भुगतान हिस्ट्री साफ़ हो। साथ ही टॉप-अप विकल्प भी मिल सकते हैं।"
    }
];
const FAQSection = ()=>{
    const [openIndex, setOpenIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const toggle = (index)=>setOpenIndex(openIndex === index ? null : index);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "bg-white px-4 py-10 sm:px-6 lg:px-8 rounded-lg shadow",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "text-3xl font-bold text-blue-900 text-center mb-8",
                children: "अक्सर पूछे जाने वाले प्रश्न (Frequently Asked Questions)"
            }, void 0, false, {
                fileName: "[project]/src/components/FAQSection.jsx",
                lineNumber: 160,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-4 max-w-3xl mx-auto",
                children: faqs.map((faq, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-blue-50 rounded-xl shadow-sm px-4 py-3 transition-all duration-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>toggle(index),
                                className: "flex w-full justify-between items-center text-left text-blue-900 font-medium text-base sm:text-lg",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: faq.question
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/FAQSection.jsx",
                                        lineNumber: 174,
                                        columnNumber: 15
                                    }, this),
                                    openIndex === index ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                        className: "w-5 h-5 text-blue-700"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/FAQSection.jsx",
                                        lineNumber: 176,
                                        columnNumber: 17
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                        className: "w-5 h-5 text-blue-700"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/FAQSection.jsx",
                                        lineNumber: 178,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/FAQSection.jsx",
                                lineNumber: 170,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                initial: false,
                                children: openIndex === index && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                    initial: {
                                        opacity: 0,
                                        height: 0
                                    },
                                    animate: {
                                        opacity: 1,
                                        height: "auto"
                                    },
                                    exit: {
                                        opacity: 0,
                                        height: 0
                                    },
                                    transition: {
                                        duration: 0.3
                                    },
                                    className: "overflow-hidden text-sm text-blue-800 mt-3 leading-relaxed",
                                    children: faq.answer
                                }, "content", false, {
                                    fileName: "[project]/src/components/FAQSection.jsx",
                                    lineNumber: 184,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/FAQSection.jsx",
                                lineNumber: 182,
                                columnNumber: 13
                            }, this)
                        ]
                    }, index, true, {
                        fileName: "[project]/src/components/FAQSection.jsx",
                        lineNumber: 166,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/FAQSection.jsx",
                lineNumber: 164,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/FAQSection.jsx",
        lineNumber: 159,
        columnNumber: 5
    }, this);
};
const __TURBOPACK__default__export__ = FAQSection;
}}),

};

//# sourceMappingURL=src_components_FAQSection_jsx_50bf257d._.js.map