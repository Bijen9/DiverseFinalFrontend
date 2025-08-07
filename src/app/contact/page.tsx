"use client";

import React, { useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import Logo from "../../components/assets/recaptcha-icon.svg";
import Image from "next/image";
import email from "../../components/assets/email.svg";
import whatsapp from "../../components/assets/whatsapp.svg";
import emailjs from "@emailjs/browser";
import showNotify from "../../utils/notify";

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    notRobot: false, // Added state for checkbox
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);
  const [emailError, setEmailError] = useState(false);
  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type, checked }: any = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Live email validation
    if (name === "email") {
      setEmailError(!isValidEmail(value));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValidEmail(formData.email)) {
      setSubmitStatus("Please enter a valid email address.");
      return;
    }

    // Prevent submission if notRobot is not checked
    if (!formData.notRobot) {
      setSubmitStatus("Please confirm you are not a robot.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    const now = new Date();
    const sendTime = now.toLocaleString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

    try {
      const result = await emailjs.send(
        "service_z8jn219", // Your EmailJS Service ID
        "template_0c7jugo", // Your EmailJS Template ID
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          send_time: sendTime,
        },
        "sEF5Hj-PbShDZ8fs8" // Your EmailJS Public Key
      );

      if (result.text === "OK") {
        setFormData({ name: "", email: "", message: "", notRobot: false });
        showNotify("success", "Message sent successfully!");
      } else {
        setSubmitStatus("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("EmailJS error:", error);
      setSubmitStatus("An error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans pt-[5rem]">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-12">
        <h1 className="text-3xl sm:text-4xl font-bold font-body text-gray-900 text-center mb-12">
          Get in touch with us
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 item">
          <div className=" sm:mt-4 flex flex-col lg:flex-col md:flex-row lg:space-y-4 lg:mt-1 lg:space-x-0 md:space-x-20">
            <div className=" ">
              <h2 className="text-lg font-bold font-body text-gray-900 mb-3">
                Email
              </h2>
              <div className="flex items-center text-black">
                <Image src={email} alt="emaillogo" width={22} height={22} />
                <span className="ml-3 text-base">
                  diversecreations.co.uk@gmail.com
                </span>
              </div>
            </div>
            <div>
              <h2 className="text-lg font-bold font-body text-gray-900 mb-3">
                Phone
              </h2>
              <div className="flex items-center text-black">
                <Image src={whatsapp} alt="emaillogo" width={22} height={22} />
                <span className="ml-3 text-base">+447412518018</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg sm:max-w-2xl shadow-md p-6 sm:p-8">
            <h2 className="text-xl font-bold font-body text-gray-900 mb-6">
              Contact us
            </h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 placeholder-gray-400"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2.5 border rounded-md focus:outline-none focus:ring-2 text-gray-900 placeholder-gray-400
    ${
      emailError
        ? "border-red-500 focus:ring-red-500"
        : "border-gray-300 focus:ring-green-500"
    }
  `}
                  required
                />
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder="Write Message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 placeholder-gray-400 resize-y"
                  required
                ></textarea>
              </div>

              <div>
                <div className="flex items-center justify-between border rounded-sm shadow-md p-3 sm:w-2/3">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="robot-check"
                      name="notRobot"
                      checked={formData.notRobot}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-green-500 border-gray-300 rounded focus:ring-green-500"
                    />
                    <label
                      htmlFor="robot-check"
                      className="ml-2 text-sm text-gray-700"
                    >
                      I&apos;m not a robot
                    </label>
                  </div>
                  <div className="flex flex-col items-center text-xs text-gray-500">
                    <div className="flex items-center justify-end gap-1">
                      <Image src={Logo} alt="Logo" width={40} height={40} />
                    </div>
                    <div>
                      <a
                        href="https://policies.google.com/privacy"
                        className="hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Privacy
                      </a>{" "}
                      -{" "}
                      <a
                        href="https://policies.google.com/terms"
                        className="hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Terms
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-[80px] py-2.5 px-4 cursor-pointer rounded-md font-medium text-white transition-colors ${
                    isSubmitting
                      ? "bg-green-300 cursor-not-allowed"
                      : "bg-green-500 hover:bg-green-600"
                  }`}
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
                {submitStatus && (
                  <p
                    className={`mt-4 text-sm ${
                      submitStatus.includes("success")
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {submitStatus}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;
