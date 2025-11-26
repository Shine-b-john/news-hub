import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white text-center py-5 mt-auto">
      <p className="mb-0">© {new Date().getFullYear()} GlobalPoint News | Built by Surya</p>
    </footer>
  );
};

export default Footer;