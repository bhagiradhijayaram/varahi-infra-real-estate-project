import React from "react";
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaLink } from "react-icons/fa";

const FloatingContact = () => {
  return (
    <div className="fixed right-4 bottom-6 flex flex-col gap-3 z-50">
      {/* Call Icon */}
      <a
        href="tel:+919000013471"
        className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-300"
        title="Call Us"
      >
        <FaPhoneAlt size={20} />
      </a>

      {/* WhatsApp Icon */}
      <a
        href="https://wa.me/919000013471"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition-all duration-300"
        title="Chat on WhatsApp"
      >
        <FaWhatsapp size={22} />
      </a>

      {/* Email Icon */}
      <a
        href="mailto:varahiinfratownships@gmail.com"
        className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full shadow-lg transition-all duration-300"
        title="Send Email"
      >
        <FaEnvelope size={20} />
      </a>

      {/* Link Icon (e.g., website or Google Maps) */}
      <a
        href="https://drive.google.com/file/d/1ms8vH79opbwMhVPx_Xdr_TmRjEGaZu0s/view?usp=drivesdk" // <-- Replace with your actual link
        target="_blank"
        rel="noopener noreferrer"
        className="bg-gray-600 hover:bg-gray-700 text-white p-3 rounded-full shadow-lg transition-all duration-300"
        title="Visit Our Website"
      >
        <FaLink size={20} />
      </a>
    </div>
  );
};

export default FloatingContact;
