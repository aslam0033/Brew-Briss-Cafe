import React, { useState } from "react";
import contact from "../assets/contact.png";
import { FaLocationDot } from "react-icons/fa6";
import { FaMailBulk, FaPhone } from "react-icons/fa";
import { LuTimer } from "react-icons/lu";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, phone, email, city, message } = formData;

    // Empty fields validation
    if (
      !name.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !city.trim() ||
      !message.trim()
    ) {
      alert("Please fill in all the fields.");
      return;
    }

    // Name validation
    if (name.trim().length < 3) {
      alert("Please enter a valid full name.");
      return;
    }

    // Phone validation
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phoneRegex.test(phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // City validation
    if (city.trim().length < 2) {
      alert("Please enter a valid city name.");
      return;
    }

    // Message validation
    if (message.trim().length < 10) {
      alert("Your message should contain at least 10 characters.");
      return;
    }

    // Success message
    alert(
      `Message sent successfully!

Thank you, ${name}.
We have received your message and will contact you soon.`
    );

    // Clear form
    setFormData({
      name: "",
      phone: "",
      email: "",
      city: "",
      message: "",
    });
  };

  return (
    <div>
      {/* Hero Section */}

      <div
        style={{
          backgroundImage: `url(${contact})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="flex flex-col items-center justify-center gap-5 bg-black/40 px-4 py-20 text-center text-white sm:py-24 md:py-28 lg:py-30">
          <h1 className="text-3xl font-semibold sm:text-4xl md:text-5xl">
            Contact Us
          </h1>

          <div className="flex max-w-xl flex-col items-center justify-center gap-2 text-sm sm:text-base">
            <p>We'd love to hear from you.</p>

            <p>
              Reach out for reservations, feedback or any inquiries.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Section */}

      <section className="bg-orange-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 md:py-12 lg:flex-row lg:gap-10 lg:px-8">
          
          {/* Contact Information */}

          <div className="w-full lg:w-[32%]">
            <h1 className="text-sm font-semibold tracking-wider text-amber-500">
              GET IN TOUCH
            </h1>

            <h1 className="pb-3 pt-1 text-3xl font-semibold underline sm:text-4xl">
              Let's Connect
            </h1>

            <p className="mb-7 leading-7 text-gray-600">
              Have a question or need assistance? We're here to help!
            </p>

            <div className="flex flex-col gap-5">
              
              {/* Location */}

              <div className="flex items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-orange-100">
                  <FaLocationDot className="text-2xl text-amber-900" />
                </div>

                <div>
                  <h1 className="font-semibold">Location</h1>
                  <p className="text-sm text-gray-600 sm:text-base">
                    Near SRA Club
                  </p>
                  <p className="text-sm text-gray-600 sm:text-base">
                    Jamkhandi, 587301
                  </p>
                </div>
              </div>

              {/* Phone */}

              <div className="flex items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-orange-100">
                  <FaPhone className="text-2xl text-amber-900" />
                </div>

                <div>
                  <h1 className="font-semibold">Phone</h1>
                  <p className="text-sm text-gray-600 sm:text-base">
                    +91 9876543221
                  </p>
                </div>
              </div>

              {/* Email */}

              <div className="flex items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-orange-100">
                  <FaMailBulk className="text-2xl text-amber-900" />
                </div>

                <div className="min-w-0">
                  <h1 className="font-semibold">Email</h1>
                  <p className="break-all text-sm text-gray-600 sm:text-base">
                    help@brewblisscafe.com
                  </p>
                </div>
              </div>

              {/* Opening Hours */}

              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-orange-100">
                  <LuTimer className="text-2xl text-amber-900" />
                </div>

                <div>
                  <h1 className="font-semibold">Opening Hours</h1>

                  <p className="text-sm text-gray-600 sm:text-base">
                    Mon-Fri : 7:00 AM - 9:00 PM
                  </p>

                  <p className="text-sm text-gray-600 sm:text-base">
                    Sat-Sun : 8:00 AM - 10:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}

          <div className="w-full rounded-lg bg-white p-5 shadow-md sm:p-6 lg:w-[68%]">
            <form onSubmit={handleSubmit}>
              <h1 className="pb-3 text-2xl font-semibold sm:text-3xl">
                Send Us a Message
              </h1>

              {/* Form Fields */}

              <div className="grid grid-cols-1 gap-x-6 gap-y-5 py-5 md:grid-cols-2">
                
                {/* Full Name */}

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="font-medium text-gray-700"
                  >
                    Full Name
                  </label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 p-2.5 shadow-sm outline-none transition focus:border-amber-800 focus:ring-1 focus:ring-amber-800"
                    placeholder="Enter your full name"
                  />
                </div>

                {/* Email */}

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="font-medium text-gray-700"
                  >
                    Email
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 p-2.5 shadow-sm outline-none transition focus:border-amber-800 focus:ring-1 focus:ring-amber-800"
                    placeholder="Enter your email"
                  />
                </div>

                {/* Phone */}

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="phone"
                    className="font-medium text-gray-700"
                  >
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    maxLength="10"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 p-2.5 shadow-sm outline-none transition focus:border-amber-800 focus:ring-1 focus:ring-amber-800"
                    placeholder="Enter your phone number"
                  />
                </div>

                {/* City */}

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="city"
                    className="font-medium text-gray-700"
                  >
                    City
                  </label>

                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 p-2.5 shadow-sm outline-none transition focus:border-amber-800 focus:ring-1 focus:ring-amber-800"
                    placeholder="Enter your city"
                  />
                </div>
              </div>

              {/* Message */}

              <div className="flex flex-col gap-2 py-3">
                <label
                  htmlFor="message"
                  className="font-medium text-gray-700"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="7"
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-md border border-gray-300 p-3 shadow-sm outline-none transition focus:border-amber-800 focus:ring-1 focus:ring-amber-800"
                />
              </div>

              {/* Submit Button */}

              <button
                type="submit"
                className="mt-3 w-full rounded-md bg-amber-900 py-3 font-semibold text-white transition hover:bg-amber-950"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;