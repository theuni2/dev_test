import React from "react";

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white mt-10 py-6 text-center md:text-left">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-sm">
          © {new Date().getFullYear()} Gharsahyog. All rights reserved.
        </p>
        <div className="flex space-x-4 text-sm"></div>
      </div>

      {/* Disclaimer */}
      <div className="mt-4 px-4 max-w-7xl text-xs text-blue-200 mx-auto">
        *Disclaimer: The content on this site is collected from publicly
        available sources and is for informational purposes only. Please verify
        all scheme details with official government websites before making any
        decisions.
      </div>
    </footer>
  );
};

export default Footer;
