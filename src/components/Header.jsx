"use client";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import logo from "../../public/logo1.png";
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home | होम", href: "/" },
{ name: "Schemes | योजनाएँ", href: "/government-schemes" },
{ name: "Loan Info | ऋण जानकारी", href: "/loan-info" },
{ name: "Buy House | घर खरीदें", href: "/house" },

  ];
  // const navLinks = [
  //   { name: "Home", href: "/" },
  //   { name: "Schemes", href: "/government-schemes" },
  //   { name: "Loan Info", href: "/loan-info" },
  //   { name: "Buy House", href: "/house" },
  // ];

  return (
    <header className="bg-blue-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
        <Link href="/">
          <h1 className="text-xl sm:text-2xl font-bold flex items-center gap-1.5">
            <img src={logo.src} alt="logo" className=" h-10" />
            Gharsahyog
          </h1>
        </Link>

        <nav className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-yellow-300 transition"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <button
          className="md:hidden"
          onClick={() => setIsOpen(true)}
          aria-label="Open Menu"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/40 bg-opacity-40 z-40"
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-blue-800/50 backdrop-blur-2xl text-white z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-4 py-4 border-b border-blue-700">
          <h2 className="text-lg font-semibold">Menu</h2>
          <button onClick={() => setIsOpen(false)} aria-label="Close Menu">
            <X size={24} />
          </button>
        </div>

        <div className="px-4 py-4 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block  border-blue-700 pb-2 hover:text-yellow-300 transition"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
