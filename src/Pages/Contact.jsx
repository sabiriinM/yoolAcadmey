import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { FaPhone, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaArrowRight, FaPaperPlane } from 'react-icons/fa'
import React, { useState } from "react";

export default function Contact() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const [loading, setLoading] = useState(false);
  const programs = [
  "Data Analysis",
  "Web Development",
  "Graphic Design",
  "Video Editing",
  "Digital Marketing",
  "Content Creation",
  "Project Management",
  "Research Methodology",
  "Entrepreneurship & Business",
  "Monitoring & Evaluation",
];

  const [notification, setNotification] = useState({
     show: false,
     type: "",
     text: "",
  });

//check if form is valid before submitting
  const validateForm = () => {
  let newErrors = {};

  if (!fullName.trim()) {
    newErrors.fullName = "Full name is required";
  }

  if (!email.trim()) {
    newErrors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    newErrors.email = "Enter a valid email";
  }

  if (!program) {
    newErrors.program = "Please select a program";
  }

  if (!message.trim()) {
    newErrors.message = "Message is required";
  } else if (message.length < 10) {
    newErrors.message =
      "Message must be at least 10 characters";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  try {
    setLoading(true);

    const res = await fetch(
      "http://localhost:5000/api/contact",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          email,
          program,
          message,
        }),
      }
    );

    const data = await res.json();

    if (res.ok) {
      setNotification({
        show: true,
        type: "success",
        text:
          data.message ||
          "Message sent successfully!",
      });

      setFullName("");
      setEmail("");
      setProgram("");
      setMessage("");
      setErrors({});
    } else {
      setNotification({
        show: true,
        type: "error",
        text:
          data.message ||
          "Something went wrong",
      });
    }
  } catch (error) {
    setNotification({
      show: true,
      type: "error",
      text: "Server connection failed",
    });
  } finally {
    setLoading(false);

    setTimeout(() => {
      setNotification({
        show: false,
        type: "",
        text: "",
      });
    }, 4000);
  }
};
  return (
    <>
      <Navbar />
      <div className="bg-white min-h-screen font-sans text-gray-800 dark:bg-gray-900 dark:text-gray-300">
        {/* ── Hero ── */}
        <div className="px-12 pt-24 pb-14 border-b border-gray-100">
          <p className="text-xs tracking-widest uppercase text-primary font-display font-medium mb-5">
            Get In Touch
          </p>
          <h1 className="text-6xl font-extrabold font-display leading-tight text-gray-900 dark:text-white max-w-2xl mb-5">
            Let&apos;s start your{' '}
            <span className="italic text-primary">tech journey.</span>
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed max-w-xl font-light">
            Whether you have questions about our curriculum, need corporate
            consultancy, or just want to say hello — our team is ready to assist you.
          </p>
        </div>

        {/* ── Main Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr]">

          {/* Left — Contact Cards */}
          <div className="px-12 py-12 border-b lg:border-b-0 lg:border-r border-gray-100">
            <p className="text-xs tracking-widest uppercase text-gray-400 font-medium mb-7">
              Contact Options
            </p>

            {/* Call */}
            <div className="cp-card border border-gray-200 rounded-2xl p-6 mb-4 bg-white">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center mb-4">
                <FaPhone className="text-indigo-500" />
              </div>
              <p className="font-semibold text-gray-800 mb-1">Call Us</p>
              <p className="text-sm text-gray-400 mb-3 leading-relaxed">
                Speak directly with our admissions team.
              </p>
              <a href="tel:0617527288" className="text-indigo-500 font-semibold text-sm hover:underline">
                +252 617 527 288
              </a>
            </div>

            {/* Email */}
            <div className="cp-card border border-gray-200 rounded-2xl p-6 mb-4 bg-white">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center mb-4">
                <FaEnvelope className="text-indigo-500" />
              </div>
              <p className="font-semibold text-gray-800 mb-1">Email Us</p>
              <p className="text-sm text-gray-400 mb-3 leading-relaxed">
                For general inquiries and program support.
              </p>
              <a href="mailto:info@techschool.so" className="text-indigo-500 font-semibold text-sm hover:underline">
                info@techschool.so
              </a>
            </div>

            {/* WhatsApp */}
            <div className="cp-card border border-gray-200 rounded-2xl p-6 bg-white">
              <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center mb-4">
                <FaWhatsapp className="text-green-500 text-lg" />
              </div>
              <div className="flex items-center gap-2 mb-1">
                <p className="font-semibold text-gray-800">WhatsApp Us</p>
                <span className="animate-pulse-dot w-2 h-2 rounded-full bg-green-500 inline-block" />
              </div>
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                Message us instantly for quick program info.
              </p>
              <a
                href="https://wa.me/252617527288"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
              >
                <FaWhatsapp /> WhatsApp Us
              </a>
            </div>
          </div>

          {/* Right — Form */}
          <div className="px-12 py-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-1">Send a Message</h2>
            <p className="text-sm text-gray-400 font-light mb-9">
              We&apos;ll get back to you within 24 hours.
            </p>

            {/* <form onSubmit={(e) => e.preventDefault()} className="space-y-5"> */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name + Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 font-medium mb-2">
                    Full Name
                  </label>
                  <input
                    value={fullName}
                    onChange={(e) =>
                      setFullName(e.target.value)
                    }
                    type="text"
                    placeholder="Your full name"
                    className={`cp-input w-full bg-gray-50 border rounded-xl px-4 py-3.5 text-sm ${
                      errors.fullName
                        ? "border-red-500"
                        : "border-gray-200"
                    }`}
                  />

                  {errors.fullName && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 font-medium mb-2">
                    Email Address
                  </label>
                  <input
                     value={email}
                     onChange={(e) =>
                       setEmail(e.target.value)
                     }
                     type="email"
                     placeholder="your@email.com"
                     className={`cp-input w-full bg-gray-50 border rounded-xl px-4 py-3.5 text-sm ${
                       errors.email
                         ? "border-red-500"
                         : "border-gray-200"
                     }`}
                   />

                   {errors.email && (
                     <p className="text-red-500 text-xs mt-1">
                       {errors.email}
                     </p>
                   )}
                </div>
              </div>

              {/* Program */}
             <div>
                <label className="block text-xs tracking-widest uppercase text-gray-400 font-medium mb-2">
                  Program of Interest
                </label>

                 <select
                   value={program}
                   onChange={(e) => setProgram(e.target.value)}
                   className={`cp-select w-full bg-gray-50 border rounded-xl px-4 py-3.5 text-sm ${
                     errors.program
                       ? "border-red-500"
                       : "border-gray-200"
                   }`}
                 >
                   <option value="">
                                    Select a program...
                   </option>

                   {programs.map((item) => (
                     <option key={item} value={item}>
                       {item}
                     </option>
                   ))}
                 </select>

                 {errors.program && (
                   <p className="text-red-500 text-xs mt-1">
                     {errors.program}
                   </p>
                 )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-gray-400 font-medium mb-2">
                  Message
                </label>
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} placeholder="Tell us about your goals and how we can help..."
                  className={`cp-textarea cp-input w-full bg-gray-50 border rounded-xl px-4 py-3.5 text-sm ${
                     errors.message
                       ? "border-red-500"
                       : "border-gray-200"
                   }`}
                 />

                 {errors.message && (
                   <p className="text-red-500 text-xs mt-1">
                     {errors.message}
                   </p>
                 )}
              </div>
               {notification.show && (
                   <div
                     className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                       notification.type === "success"
                         ? "bg-green-50 border-green-200 text-green-700"
                         : "bg-red-50 border-red-200 text-red-700"
                     }`}
                  >
                    {notification.text}
                  </div>
                 )}

              <button type="submit" disabled={loading}
                 className="w-full flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-300 text-white font-medium py-4 rounded-xl transition-all text-sm">
                   {loading ? ( "Sending...") : (
                     <>
                       <FaPaperPlane className="text-xs" />
                       Send Message
                     </>
                   )}
               </button>

              
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-linear-to-r from-transparent via-indigo-200 to-transparent" />

        {/* ── Campus ── */}
        <div className="flex flex-wrap items-center gap-6 px-12 py-10">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center shrink-0">
            <FaMapMarkerAlt className="text-indigo-500 text-xl" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">Our Campus</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Mogadishu, Somalia — open Sunday through Thursday, 8 AM – 5 PM
            </p>
          </div>
          <a
            href="https://maps.google.com/?q=Mogadishu,Somalia"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto flex items-center gap-2 text-indigo-500 font-medium text-sm hover:opacity-75 transition-opacity"
          >
            Get Directions <FaArrowRight className="text-xs" />
          </a>
        </div>

      </div>
      <Footer/>
    </>
  )
}
