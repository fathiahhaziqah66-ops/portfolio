import React from "react";
import { PERSONAL_INFO } from "../data/portfolioData";

const Footer = () => (
  <footer className="py-8 px-[5%] lg:px-[10%] border-t border-pink-900/20 text-center">
    <p className="text-gray-600 text-sm">
      © {new Date().getFullYear()} <span className="text-pink-400">{PERSONAL_INFO.name}</span> · Built with ♡ using React + Vite
    </p>
  </footer>
);

export default Footer;
