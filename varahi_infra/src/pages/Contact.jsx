import { motion } from "framer-motion";
import { MdOutlineEmail } from "react-icons/md";
import { PiBuildingOffice } from "react-icons/pi";
import { IoCallOutline } from "react-icons/io5";
import { useState } from "react";
import ShortBanner from "../components/layout/ShortBanner";

const contactInfo = [
  {
    id: 1,
    icon: <MdOutlineEmail />,
    title: "Email Support",
    paragraph: "Our team can respond in real time.",
    info: "varahiinfratownships@gmail.com",
  },
  {
    id: 2,
    icon: <PiBuildingOffice />,
    title: "Visit Our Office",
    paragraph: "Visit our location in real life.",
    info: "#134-13, Amaravathi Rd, Nagaralu Beside Kaveri Tiffin's Guntur, 522034",
  },
  {
    id: 3,
    icon: <IoCallOutline />,
    title: "Call Us Directly",
    paragraph: "Available during working hours.",
    info: "+91 90000 13471",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = `New Enquiry from ${formData.firstName} ${formData.lastName}`;
    const body = `Name: ${formData.firstName} ${formData.lastName}%0D%0AEmail: ${formData.email}%0D%0APhone: ${formData.phone}%0D%0AMessage: ${formData.message}`;
    const mailtoLink = `mailto:varahiinfratownships@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${body}`;

    window.location.href = mailtoLink;
  };

  const sectionHeading = {
    title: "Contact us",
    content:
      "Get in touch with Varahi Infra Townships — we’re here to help you find your ideal investment.",
  };

  return (
    <>
      <ShortBanner sectionHeadingInfo={sectionHeading} />
      <section className="flex flex-col items-center lg:flex-row w-full max-w-[1350px] mx-auto gap-6 my-16 px-4">
        <motion.div
          className="lg:w-1/2 w-full flex flex-col gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-xl font-semibold text-gray-800">Guntur</h3>
          <p className="text-gray-600">
            #134-13, Amaravathi Rd, Nagaralu Beside Kaveri Tiffin's Guntur,
            522034
          </p>
          <div className="w-full h-64 lg:h-[600px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3828.921652584874!2d80.437612!3d16.326947!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4a755cb1787785%3A0xffa75dba584bf624!2s8CGQ%2BM3%2C%20Guntur%2C%20Andhra%20Pradesh%2C%20India!5e0!3m2!1sen!2sus!4v1761281248453!5m2!1sen!2sus"
              className="w-full h-full border-0 rounded-lg"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Guntur Location"
            ></iframe>
          </div>
        </motion.div>
        <motion.div
          className="lg:w-1/2 w-full lg:p-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-3xl font-semibold text-gray-800 mb-3">
            Let’s Get in Touch!
          </h2>
          <p className="text-gray-600 mb-8">
            Have questions or want to know more about our projects? Fill out the
            form below and our team will reach out to you soon.
          </p>

          <motion.form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex flex-col">
              <label className="text-sm text-gray-700 mb-1">First Name</label>
              <input
                type="text"
                name="firstName"
                placeholder="Enter your first name"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm text-gray-700 mb-1">Last Name</label>
              <input
                type="text"
                name="lastName"
                placeholder="Enter your last name"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col sm:col-span-2">
              <label className="text-sm text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
              />
            </div>

            <div className="flex flex-col sm:col-span-2">
              <label className="text-sm text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
              />
            </div>

            <div className="flex flex-col sm:col-span-2">
              <label className="text-sm text-gray-700 mb-1">Message</label>
              <textarea
                rows="4"
                name="message"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none w-full"
              ></textarea>
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-all duration-300"
              >
                Send Message
              </button>
            </div>
          </motion.form>
        </motion.div>
      </section>
      <section className="w-full max-w-[1350px] mx-auto px-4 mb-15">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <label className="text-gray-600 font-semibold">Reach Out To Us</label>
          <h3 className="text-3xl font-bold mt-2">
            We'd Love to Hear From You
          </h3>
          <p className="text-gray-600 mt-2 flex gap-1">
            <span> Or just reach out manually to </span>
            <a
              href="mailto:varahiinfratownships@gmail.com"
              className="text-blue-600 hover:text-blue-500 cursor-pointer flex items-center"
            >
              varahiinfratownships@gmail.com
            </a>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="h-12 w-12 flex items-center justify-center rounded-full bg-blue-100 mb-4 text-blue-600 text-2xl">
                {item.icon}
              </div>
              <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
              <p className="text-gray-600 mb-1">{item.paragraph}</p>
              <p className="text-gray-500 text-sm text-center">{item.info}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Contact;
