import React, { useState } from "react";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import emailjs from "@emailjs/browser";

import {
  FiUser,
  FiMail,
  FiPhone,
  FiCalendar,
  FiUsers,
  FiMessageSquare,
} from "react-icons/fi";

// Initialize EmailJS
emailjs.init("Rsx4BVQD0wPxAM35y");

const FirstTimerForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    visitDate: "",
    attendees: "",
    prayerRequest: "",
  });

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const loadingToast = toast.loading(
      "Submitting your registration..."
    );

    try {
      // Full visitor name
      const fullName = (
        formData.firstName +
        " " +
        formData.lastName
      ).trim();

      // Complete message
      const message =
        "New First-Time Visitor Registration\n\n" +
        "First Name: " +
        formData.firstName +
        "\n" +
        "Last Name: " +
        formData.lastName +
        "\n" +
        "Email: " +
        formData.email +
        "\n" +
        "Phone: " +
        formData.phone +
        "\n" +
        "Preferred Service: " +
        formData.service +
        "\n" +
        "Planned Visit Date: " +
        formData.visitDate +
        "\n" +
        "Number of People Attending: " +
        formData.attendees +
        "\n" +
        "Prayer Request: " +
        (formData.prayerRequest || "None");

      // Data sent to EmailJS
      const templateParams = {
        from_name: fullName,
        reply_to: formData.email,
        subject: "New First-Time Visitor Registration",

        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        service: formData.service,
        visitDate: formData.visitDate,
        attendees: formData.attendees,
        prayerRequest: formData.prayerRequest || "None",

        message: message,
      };

      console.log("Sending registration:", templateParams);

      const result = await emailjs.send(
        "service_93w653o",
        "template_pyghv1d",
        templateParams
      );

      console.log("EMAILJS SUCCESS:", result);

      toast.dismiss(loadingToast);

      toast.success(
        "Thank you for registering! We look forward to welcoming you to RCCG Divine Assembly.",
        {
          duration: 5000,
        }
      );

      // Clear form after successful submission
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        service: "",
        visitDate: "",
        attendees: "",
        prayerRequest: "",
      });
    } catch (error) {
      console.error("EMAILJS FAILED:", error);

      toast.dismiss(loadingToast);

      toast.error(
        error && error.text
          ? error.text
          : "Sorry, your registration could not be submitted.",
        {
          duration: 5000,
        }
      );
    }
  };

  return (
    <>
      <Toaster position="top-right" />

      <section
        id="first-timer-form"
        className="bg-white py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="font-inter text-sm uppercase tracking-[0.35em] text-[#D4AF37]">
              FIRST-TIME VISITOR
            </p>

            <h2 className="mt-5 font-didot text-4xl text-[#06111F] md:text-5xl">
              Plan Your Visit
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              We'd love to know you're coming. Complete the form below so
              we can prepare to give you a warm welcome.
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mt-16 max-w-5xl rounded-3xl border border-gray-200 bg-white p-10 shadow-2xl"
          >
            <div className="grid gap-8 md:grid-cols-2">

              {/* First Name */}
              <div>
                <label className="mb-2 block font-medium text-[#06111F]">
                  First Name
                </label>

                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    required
                    className="w-full rounded-xl border border-gray-300 py-4 pl-12 pr-4 outline-none transition focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Last Name */}
              <div>
                <label className="mb-2 block font-medium text-[#06111F]">
                  Last Name
                </label>

                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    required
                    className="w-full rounded-xl border border-gray-300 py-4 pl-12 pr-4 outline-none transition focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block font-medium text-[#06111F]">
                  Email Address
                </label>

                <div className="relative">
                  <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@email.com"
                    required
                    className="w-full rounded-xl border border-gray-300 py-4 pl-12 pr-4 outline-none transition focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block font-medium text-[#06111F]">
                  Phone Number
                </label>

                <div className="relative">
                  <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+234..."
                    required
                    className="w-full rounded-xl border border-gray-300 py-4 pl-12 pr-4 outline-none transition focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label className="mb-2 block font-medium text-[#06111F]">
                  Preferred Service
                </label>

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-gray-300 p-4 outline-none focus:border-[#D4AF37]"
                >
                  <option value="">
                    Select a Service
                  </option>

                  <option value="Sunday Worship">
                    Sunday Worship
                  </option>

                  <option value="Tuesday Bible Study">
                    Tuesday Bible Study
                  </option>

                  <option value="Thursday Prayer Meeting">
                    Thursday Prayer Meeting
                  </option>

                  <option value="Friday Holy Ghost Service">
                    Friday Holy Ghost Service
                  </option>
                </select>
              </div>

              {/* Visit Date */}
              <div>
                <label className="mb-2 block font-medium text-[#06111F]">
                  Planned Visit Date
                </label>

                <div className="relative">
                  <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="date"
                    name="visitDate"
                    value={formData.visitDate}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-gray-300 py-4 pl-12 pr-4 outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Attendees */}
              <div className="md:col-span-2">
                <label className="mb-2 block font-medium text-[#06111F]">
                  Number of People Attending
                </label>

                <div className="relative">
                  <FiUsers className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="number"
                    name="attendees"
                    value={formData.attendees}
                    onChange={handleChange}
                    min="1"
                    placeholder="1"
                    required
                    className="w-full rounded-xl border border-gray-300 py-4 pl-12 pr-4 outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Prayer Request */}
              <div className="md:col-span-2">
                <label className="mb-2 block font-medium text-[#06111F]">
                  Prayer Request (Optional)
                </label>

                <div className="relative">
                  <FiMessageSquare className="absolute left-4 top-6 text-gray-400" />

                  <textarea
                    rows="5"
                    name="prayerRequest"
                    value={formData.prayerRequest}
                    onChange={handleChange}
                    placeholder="Share your prayer request..."
                    className="w-full rounded-xl border border-gray-300 py-4 pl-12 pr-4 outline-none transition focus:border-[#D4AF37]"
                  />
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="mt-10 text-center">
              <button
                type="submit"
                className="rounded-full bg-[#D4AF37] px-10 py-4 font-semibold text-[#06111F] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E5C14B]"
              >
                Register My Visit
              </button>
            </div>
          </motion.form>
        </div>
      </section>
    </>
  );
};

export default FirstTimerForm;
