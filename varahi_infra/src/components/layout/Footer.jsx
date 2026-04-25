import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaPinterest,
} from "react-icons/fa";
import { CiMail, CiLocationOn, CiPhone } from "react-icons/ci";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <footer className="bg-black text-white py-16 px-4">
        <section>
          <div className="w-full max-w-[1350px] mx-auto flex flex-col justify-between px-4 gap-12 lg:flex-row">
            {/* Logo */}
            <div className="flex flex-col gap-1">
              <img
                src="https://res.cloudinary.com/dasvdkncm/image/upload/v1761106444/Varahi-Townships-Logo_page-0001-min-removebg-preview_itbahi.png"
                alt=""
                className="h-30 w-50 object-contain"
              />
              <p className="text-gray-300 max-w-sm">
                Varahi Infra Townships brings innovation and quality to real
                estate, offering reliable residential and commercial projects
                designed to enhance modern living. We prioritize customer
                satisfaction, transparency, and lasting value in every venture.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:px-6">
              {/* Platform */}
              <div>
                <h3 className="font-semibold text-lg mb-4">Important Links</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="hover:text-white cursor-pointer">
                    <Link to="/">Home</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link to="/about">About</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link to="/gallery">Gallery</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link to="/contact">Contact</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">Company</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-4">Our Top Projects</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="hover:text-white cursor-pointer">
                    <Link to="/projects/golden-prime-city-narukullapadu">
                      Golden Prime City - Narukullapadu
                    </Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link to="/projects/panchakshari-garden-gorlavari-palem">
                      Panchakshari Garden - Gorlavari Palem
                    </Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link to="/projects/jewel-city-jonnalagadda">
                      Jewel City - Jonnalagadda
                    </Link>
                  </li>
                  <li className="hover:text-white cursor-pointer">
                    <Link to="/projects/ksr-developers-pedaparimi">
                      KSR Developers - Pedaparimi
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Contact Details</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="hover:text-white cursor-pointer">
                  <a
                    href="mailto:varahiinfratownships@gmail.com"
                    className="hover:text-white cursor-pointer flex items-center"
                  >
                    <CiMail size={20} className="inline-block mr-2" />
                    varahiinfratownships@gmail.com
                  </a>
                </li>
                <li className="hover:text-white cursor-pointer">
                  <a
                    href="tel:+919000013471"
                    className="hover:text-white cursor-pointer flex items-center"
                  >
                    <CiPhone size={20} className="inline-block mr-2" />
                    +91 90000 13471
                  </a>
                </li>
                <li className="hover:text-white cursor-pointer max-w-sm">
                  <a
                    href="https://maps.app.goo.gl/f14b3nqkxxzfGqZu9"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <CiLocationOn size={20} className="inline-block mr-2" />
                    #134-13, Amaravathi Rd, Nagaralu Beside Kaveri Tiffin's
                    Guntur, 522034
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <div className="max-w-[1350px] mx-auto px-4 flex flex-col lg:flex-row justify-between items-center gap-6 text-white mt-10">
          {/* Links */}
          <div className="flex flex-col md:flex-row gap-4 text-center md:text-left text-gray-300">
            <a href="/terms" className="hover:text-white cursor-pointer">
              Terms of Service
            </a>
            <a href="/cookies" className="hover:text-white cursor-pointer">
              Cookie Settings
            </a>
            <a href="/privacy" className="hover:text-white cursor-pointer">
              Privacy Policy
            </a>
            <a href="/" className="hover:text-white cursor-pointer">
              &copy; {new Date().getFullYear()} Varahi Infra Townships
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 text-lg text-gray-300">
            <a
              href="https://www.facebook.com/varahi.infra.townships/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white cursor-pointer"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.instagram.com/varahi_infra_townships/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white cursor-pointer"
            >
              <FaInstagram />
            </a>
            {/* <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white cursor-pointer"
            >
              <FaTwitter />
            </a> */}
            <a
              href="https://in.pinterest.com/varahiinfratownships/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white cursor-pointer"
            >
              <FaPinterest />
            </a>
            <a
              href="https://www.youtube.com/@VARAHIINFRATOWNSHIPS"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white cursor-pointer"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
