import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Reveal from "../Reveal";

const Contact = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        "service_cfsrajc",
        "template_3h4dton",
        form.current,
        { publicKey: "BJjN8MFQyy46ciIh5" }
      )
      .then(
        () => {
          form.current.reset(); // Reset form fields after sending
          toast.success("Message sent successfully! ✅", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        },
        (error) => {
          console.error("Error sending message:", error);
          const errorMessage =
            error?.text || "Failed to send message. Please try again.";
          toast.error(errorMessage, {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        }
      )
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-24 px-[7vw] md:px-[7vw] lg:px-[14vw]"
    >
      {/* Toast Container */}
      <ToastContainer />

      {/* Section Title */}
      <Reveal className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">CONTACT</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-white via-zinc-400 to-zinc-700 mx-auto mt-3 rounded-full"></div>
        <p className="text-zinc-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
          I’d love to hear from you—reach out for any opportunities or questions!
        </p>
      </Reveal>

      {/* Contact Form */}
      <Reveal delay={100} className="w-full max-w-md bg-[#111114] p-6 sm:p-8 rounded-2xl shadow-lg border border-zinc-800">
        <h3 className="text-xl font-semibold text-white text-center">
          Connect With Me <span className="ml-1">🚀</span>
        </h3>

        <form ref={form} onSubmit={sendEmail} className="mt-4 flex flex-col space-y-4">
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="w-full p-3 rounded-xl bg-[#18181b] text-white border border-zinc-700 focus:outline-none focus:border-white placeholder:text-zinc-500"
          />
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="w-full p-3 rounded-xl bg-[#18181b] text-white border border-zinc-700 focus:outline-none focus:border-white placeholder:text-zinc-500"
          />
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            className="w-full p-3 rounded-xl bg-[#18181b] text-white border border-zinc-700 focus:outline-none focus:border-white placeholder:text-zinc-500"
          />
          <textarea
            name="message"
            placeholder="Message"
            rows="4"
            required
            className="w-full p-3 rounded-xl bg-[#18181b] text-white border border-zinc-700 focus:outline-none focus:border-white placeholder:text-zinc-500"
          />
          
          {/* Send Button */}
          <button
            type="submit"
            disabled={isSending}
            className="w-full bg-white text-zinc-950 hover:bg-zinc-200 py-3 font-bold rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSending ? "Sending..." : "Send"}
          </button>
        </form>
      </Reveal>
    </section>
  );
};

export default Contact;
