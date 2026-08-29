import React, { useState } from "react";
import reserve from "../assets/reserve.png";
import { FaLocationPin } from "react-icons/fa6";
import { FaPhone, FaTimesCircle } from "react-icons/fa";

function Reserve() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    time: "",
    email: "",
    date: "",
    people: "",
    request: "",
  });

  // Today's date in YYYY-MM-DD format
  const today = new Date().toLocaleDateString("en-CA");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, phone, time, email, date, people } = formData;

    // Check empty fields
    if (
      !name.trim() ||
      !phone.trim() ||
      !time ||
      !email.trim() ||
      !date ||
      !people
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    // Full name validation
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

    // Past date validation
    if (date < today) {
      alert("Past dates cannot be selected.");
      return;
    }

    // People validation
    const numberOfPeople = Number(people);

    if (numberOfPeople < 1 || numberOfPeople > 20) {
      alert("Number of people must be between 1 and 20.");
      return;
    }

    // Get selected day
    const selectedDate = new Date(`${date}T00:00:00`);
    const day = selectedDate.getDay();

    // Sunday = 0
    // Saturday = 6

    const isWeekend = day === 0 || day === 6;

    // Opening hours
    const openingTime = isWeekend ? "08:00" : "07:00";
    const closingTime = isWeekend ? "22:00" : "21:00";

    if (time < openingTime || time > closingTime) {
      alert(
        isWeekend
          ? "On Saturday and Sunday, reservations are available from 8:00 AM to 10:00 PM."
          : "From Monday to Friday, reservations are available from 7:00 AM to 9:00 PM."
      );
      return;
    }

    // Prevent selecting a past time if today's date is selected
    if (date === today) {
      const now = new Date();

      const currentTime = `${String(now.getHours()).padStart(
        2,
        "0"
      )}:${String(now.getMinutes()).padStart(2, "0")}`;

      if (time <= currentTime) {
        alert("Please select a future time.");
        return;
      }
    }

    // Successful reservation
    alert(
      `Reservation Successful!

Name: ${name}
Date: ${date}
Time: ${time}
Guests: ${people}

Your table has been reserved successfully.`
    );

    // Clear the form
    setFormData({
      name: "",
      phone: "",
      time: "",
      email: "",
      date: "",
      people: "",
      request: "",
    });
  };

  return (
    <div className="min-h-screen bg-orange-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:justify-between">
        
        {/* Reservation Form */}

        <div className="w-full lg:w-[65%]">
          <h1 className="pb-2 text-sm font-semibold tracking-wider text-amber-500">
            BOOK A TABLE
          </h1>

          <h1 className="mb-5 text-2xl font-semibold text-gray-900 sm:text-3xl">
            We'll Save a Seat for You
          </h1>

          <form onSubmit={handleSubmit}>
            
            {/* Form fields */}

            <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
              
              {/* Full Name */}

              <div className="flex flex-col py-3">
                <label
                  htmlFor="name"
                  className="mb-2 font-semibold text-gray-800"
                >
                  Full Name
                </label>

                <input
                  className="w-full rounded-md bg-white px-3 py-2.5 shadow-md outline-none transition focus:ring-2 focus:ring-amber-700"
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                />
              </div>

              {/* Email */}

              <div className="flex flex-col py-3">
                <label
                  htmlFor="email"
                  className="mb-2 font-semibold text-gray-800"
                >
                  Email Address
                </label>

                <input
                  className="w-full rounded-md bg-white px-3 py-2.5 shadow-md outline-none transition focus:ring-2 focus:ring-amber-700"
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                />
              </div>

              {/* Phone */}

              <div className="flex flex-col py-3">
                <label
                  htmlFor="phone"
                  className="mb-2 font-semibold text-gray-800"
                >
                  Phone Number
                </label>

                <input
                  className="w-full rounded-md bg-white px-3 py-2.5 shadow-md outline-none transition focus:ring-2 focus:ring-amber-700"
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength="10"
                  placeholder="Enter phone number"
                />
              </div>

              {/* Date */}

              <div className="flex flex-col py-3">
                <label
                  htmlFor="date"
                  className="mb-2 font-semibold text-gray-800"
                >
                  Date
                </label>

                <input
                  className="w-full rounded-md bg-white px-3 py-2.5 shadow-md outline-none transition focus:ring-2 focus:ring-amber-700"
                  type="date"
                  id="date"
                  name="date"
                  min={today}
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>

              {/* Time */}

              <div className="flex flex-col py-3">
                <label
                  htmlFor="time"
                  className="mb-2 font-semibold text-gray-800"
                >
                  Time
                </label>

                <input
                  className="w-full rounded-md bg-white px-3 py-2.5 shadow-md outline-none transition focus:ring-2 focus:ring-amber-700"
                  type="time"
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                />

                <p className="mt-1 text-xs text-gray-500">
                  Mon–Fri: 7:00 AM – 9:00 PM | Sat–Sun: 8:00 AM –
                  10:00 PM
                </p>
              </div>

              {/* Number of People */}

              <div className="flex flex-col py-3">
                <label
                  htmlFor="people"
                  className="mb-2 font-semibold text-gray-800"
                >
                  Number of People
                </label>

                <input
                  className="w-full rounded-md bg-white px-3 py-2.5 shadow-md outline-none transition focus:ring-2 focus:ring-amber-700"
                  type="number"
                  id="people"
                  name="people"
                  min="1"
                  max="20"
                  value={formData.people}
                  onChange={handleChange}
                  placeholder="Enter number of people"
                />
              </div>
            </div>

            {/* Special Request */}

            <div className="flex flex-col gap-2 py-4">
              <label
                htmlFor="request"
                className="font-semibold text-gray-800"
              >
                Special Request (Optional)
              </label>

              <textarea
                className="w-full resize-none rounded-md bg-white px-3 py-3 shadow-md outline-none transition focus:ring-2 focus:ring-amber-700"
                id="request"
                name="request"
                value={formData.request}
                onChange={handleChange}
                rows="6"
                placeholder="Any special request?"
              />
            </div>

            {/* Button */}

            <button
              type="submit"
              className="mt-2 w-full rounded-md bg-amber-900 py-3 font-semibold text-white transition hover:bg-amber-950"
            >
              Reserve Now
            </button>
          </form>
        </div>

        {/* Reservation Information */}

        <div className="h-fit w-full rounded-lg bg-white p-3 shadow-md lg:w-[33%]">
          <div>
            <img
              src={reserve}
              className="h-56 w-full rounded-md object-cover object-center sm:h-72 lg:h-64"
              alt="reservation"
            />
          </div>

          <div className="p-3 sm:p-4">
            <h1 className="pb-4 text-2xl font-semibold underline">
              Reservation Info
            </h1>

            <div className="flex flex-col gap-5">
              
              {/* Location */}

              <div className="flex items-center gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-orange-50 p-1 text-amber-800">
                  <FaLocationPin />
                </div>

                <div>
                  <h1 className="font-semibold">Location</h1>

                  <p className="text-sm text-gray-600 sm:text-base">
                    SRA Club Jamkhandi, 587301
                  </p>
                </div>
              </div>

              {/* Opening Hours */}

              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-orange-50 p-1 text-amber-800">
                  <FaTimesCircle />
                </div>

                <div>
                  <h1 className="font-semibold">Opening Hours</h1>

                  <p className="text-sm text-gray-600 sm:text-base">
                    Mon - Fri : 7:00 AM - 9:00 PM
                  </p>

                  <p className="text-sm text-gray-600 sm:text-base">
                    Sat - Sun : 8:00 AM - 10:00 PM
                  </p>
                </div>
              </div>

              {/* Contact */}

              <div className="flex items-center gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-orange-50 p-1 text-amber-800">
                  <FaPhone />
                </div>

                <div>
                  <h1 className="font-semibold">Contact</h1>

                  <p className="text-sm text-gray-600 sm:text-base">
                    +91 9876543215
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reserve;