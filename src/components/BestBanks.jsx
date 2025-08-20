// import React from "react";

// const banks = [
//   { name: "HDFC Bank", rate: "8.70–9.75%", fee: "0.25%" },
//   { name: "SBI", rate: "8.40% onward", fee: "≤1.5%" },
//   { name: "PNB Housing Finance", rate: "8.50% onward", fee: "≤1%" },
//   { name: "ICICI / ICICI HFC", rate: "8.70% onward", fee: "Rs 3,000" },
//   { name: "LIC HFC", rate: "8.40–8.50%", fee: "0.25%" },
// ];

// const BestBanks = () => (
//   <section className="bg-white p-6 rounded-lg shadow mb-8">
//     <h2 className="text-2xl font-bold mb-4">
//       Top Loan Providers in Ghaziabad / NCR
//     </h2>

//     {/* Desktop Table */}
//     <div className="hidden md:block">
//       <table className="w-full text-left">
//         <thead>
//           <tr className="text-gray-600 border-b">
//             <th className="py-2">Bank / HFC</th>
//             <th>Interest Rate</th>
//             <th>Processing Fees</th>
//           </tr>
//         </thead>
//         <tbody>
//           {banks.map((b) => (
//             <tr key={b.name} className="border-b">
//               <td className="py-2">{b.name}</td>
//               <td>{b.rate}</td>
//               <td>{b.fee}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>

//     {/* Mobile Cards */}
//     <div className="md:hidden space-y-4">
//       {banks.map((b) => (
//         <div
//           key={b.name}
//           className="border rounded-md p-4 bg-gray-50 text-sm shadow-sm"
//         >
//           <p className="font-semibold text-blue-900">{b.name}</p>
//           <p className="mt-1">
//             <span className="font-medium text-gray-700">Interest Rate:</span>{" "}
//             {b.rate}
//           </p>
//           <p>
//             <span className="font-medium text-gray-700">Processing Fee:</span>{" "}
//             {b.fee}
//           </p>
//         </div>
//       ))}
//     </div>

//     <p className="mt-6 text-sm text-gray-600">
//       Interest rates in Ghaziabad start at ~8.35–8.40%
//     </p>
//   </section>
// );

// export default BestBanks;

import React from "react";

const banks = [
  { name: "HDFC Bank", rate: "8.70–9.75%", fee: "0.25%" },
  { name: "SBI", rate: "8.40% से शुरू", fee: "≤1.5%" },
  { name: "PNB Housing Finance", rate: "8.50% से शुरू", fee: "≤1%" },
  { name: "ICICI / ICICI HFC", rate: "8.70% से शुरू", fee: "₹3,000" },
  { name: "LIC HFC", rate: "8.40–8.50%", fee: "0.25%" },
];

const BestBanks = () => (
  <section className="bg-white p-6 rounded-lg shadow mb-8">
    <h2 className="text-2xl font-bold mb-4 text-blue-900">
      गाज़ियाबाद / NCR के प्रमुख होम लोन प्रदाता (Top Loan Providers)
    </h2>

    {/* Desktop Table */}
    <div className="hidden md:block">
      <table className="w-full text-left">
        <thead>
          <tr className="text-gray-600 border-b">
            <th className="py-2">बैंक / HFC</th>
            <th>ब्याज दर (Interest Rate)</th>
            <th>प्रोसेसिंग फीस (Processing Fee)</th>
          </tr>
        </thead>
        <tbody>
          {banks.map((b) => (
            <tr key={b.name} className="border-b">
              <td className="py-2">{b.name}</td>
              <td>{b.rate}</td>
              <td>{b.fee}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Mobile Cards */}
    <div className="md:hidden space-y-4">
      {banks.map((b) => (
        <div
          key={b.name}
          className="border rounded-md p-4 bg-gray-50 text-sm shadow-sm"
        >
          <p className="font-semibold text-blue-900">{b.name}</p>
          <p className="mt-1">
            <span className="font-medium text-gray-700">ब्याज दर:</span>{" "}
            {b.rate}
          </p>
          <p>
            <span className="font-medium text-gray-700">प्रोसेसिंग फीस:</span>{" "}
            {b.fee}
          </p>
        </div>
      ))}
    </div>

    <p className="mt-6 text-sm text-gray-600">
      गाज़ियाबाद में ब्याज दर लगभग 8.35–8.40% से शुरू होती है।
    </p>
  </section>
);

export default BestBanks;
