"use client";
import React, { useState } from "react";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = { name, email, phone };
    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_API_BASE_URL + "/nainital-form",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );
      const result = await res.json();
      if (result.status) {
        alert("Message sent successfully!");
        setName("");
        setEmail("");
        setPhone("");
      } else {
        alert(result.error || "Failed to send message.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      alert("Something went wrong.");
    }
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-black bg-opacity-60 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <img
                src="/images/team-logo.jpg" // replace with your logo path
                alt="Nainital Tigers Logo"
                className="h-12 w-12  object-cover rounded-full"
              />
              <span className="text-white text-xl font-bold">
                Nainital Tigers
              </span>
            </div>

            {/* Desktop Menu */}
            <ul className="hidden md:flex list-none space-x-8 text-white font-semibold">
              <li>
                <a href="#home" className="hover:text-orange-500 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-orange-500 transition">
                  About
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-orange-500 transition">
                  Team
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-orange-500 transition">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#owners" className="hover:text-orange-500 transition">
                  Owners
                </a>
              </li>
              <li>
                <a href="#matches" className="hover:text-orange-500 transition">
                  Matches
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-orange-500 transition">
                  Contact
                </a>
              </li>
            </ul>

            {/* Mobile Hamburger */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white focus:outline-none"
              >
                {isOpen ? (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-black bg-opacity-95">
            <ul className="flex flex-col items-center space-y-4 py-4 text-white font-semibold">
              <li>
                <a
                  href="#home"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-orange-500 transition"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-orange-500 transition"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#team"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-orange-500 transition"
                >
                  Team
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-orange-500 transition"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#owners"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-orange-500 transition"
                >
                  Owners
                </a>
              </li>
              <li>
                <a
                  href="#matches"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-orange-500 transition"
                >
                  Matches
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-orange-500 transition"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center bg-[url('/images/img17.jpg')] bg-cover bg-center relative"
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-white px-6">
          <h1 className="text-6xl font-extrabold text-orange-500 drop-shadow-lg">
            Nainital Tigers
          </h1>
          <p className="mt-4 text-xl font-light">
            Fear the Roar • Uttarakhand Premier League
          </p>
          <a href="#contact">
            <button className="mt-6 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg shadow-lg transition">
              Join the Journey
            </button>
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-100 text-center px-6">
        <h2 className="text-4xl font-bold mb-6">About Nainital Tigers</h2>
        <p className="max-w-3xl mx-auto text-gray-700 leading-relaxed">
          Nainital Tigers is a professional cricket franchise representing
          Nainital in the Uttarakhand Premier League (UPL). Our mission is to
          promote cricketing talent, inspire young athletes, and bring glory to
          our region with passion, determination, and teamwork.
        </p>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 bg-white">
        <h2 className="text-4xl font-bold text-center mb-12">Our Warriors</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 px-8">
          {["p1.jfif", "p2.jfif", "p7.jfif", "p6.jfif"].map((src, index) => (
            <div
              key={index}
              className="bg-gray-100 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition text-center"
            >
              <img
                src={`/images/${src}`}
                alt="Player"
                className="w-40 h-40 mx-auto rounded-full object-cover mb-4 border-4 border-orange-500"
              />
              <h3 className="text-xl font-semibold">Player {index + 1}</h3>
              <p className="text-gray-600">All Rounder</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-gray-100 text-center">
        <h2 className="text-4xl font-bold mb-8">Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-6">
          {["img13.jpg", "img12.jpg", "img15.jpg", "img16.jpg"].map(
            (src, index) => (
              <img
                key={index}
                src={`/images/${src}`}
                alt="Gallery"
                className="rounded-xl shadow-md hover:scale-105 transition"
              />
            )
          )}
        </div>
      </section>

      {/* Updates Section */}
      <section id="gallery" className="py-20 bg-gray-100 text-center">
        <h2 className="text-4xl font-bold mb-8">Updates</h2>
        <div className="grid grid-cols-5 md:grid-cols-5 lg:grid-cols-4 gap-6 px-6">
          {/* {["match1.jpg", "match2.jpg", "match3.jpg", "match4.jpg"].map((src, index) => (
            <img key={index} src={`/images/${src}`} alt="Gallery" className="rounded-xl shadow-md hover:scale-105 transition" />
          ))} */}
        </div>
      </section>

      {/* Owners Section */}
      <section
        id="owners"
        className="flex justify-center items-center py-20 bg-white text-center"
      >
        <div className="w-full md:w-3/4 lg:w-1/2">
          <h2 className="text-4xl font-bold mb-12">Our Owners</h2>
          <div className="grid grid-cols-1 gap-12 px-8 max-w-5xl mx-auto">
            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition text-center">
              <img
                src="/images/img11.jpg"
                alt="Owner 1"
                className="w-40 h-40 mx-auto rounded-full object-cover mb-4 border-4 border-orange-500"
              />
              <h3 className="text-2xl font-semibold">Mrs. Aruna Yadav</h3>
              <p className="text-gray-600">Owner</p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Matches Section */}
      <section id="matches" className="py-20 bg-gray-100 text-center">
        <h2 className="text-4xl font-bold mb-12">Upcoming Matches</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto">
          {/* Match 1 */}
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition flex flex-col items-center">
            <div className="text-sm text-gray-500 font-semibold mb-2">
              Match 4 • Uttarakhand Premier League
            </div>
            <div className="flex items-center justify-center space-x-6 w-full mt-4">
              <div className="flex flex-col items-center">
                <img
                  src="/images/team-logo.jpg"
                  alt="Nainital Tigers"
                  className="w-16 h-16 rounded-full"
                />
                <span className="mt-2 font-bold text-lg">Nainital Tigers</span>
              </div>
              <span className="text-2xl font-extrabold text-orange-500">
                vs
              </span>
              <div className="flex flex-col items-center">
                <img
                  src="/images/team-logo1.jpg"
                  alt="Rishikesh Falcons"
                  className="w-16 h-16 rounded-full"
                />
                <span className="mt-2 font-bold text-lg">
                  Rishikesh Falcons
                </span>
              </div>
            </div>
            <div className="mt-6 w-full text-center text-gray-700">
              <div className="font-semibold text-xl">28th September</div>
              <div className="text-sm text-orange-600 mt-1">
                Match Starts at 5:30 AM
              </div>
            </div>
          </div>

          {/* Match 2 */}
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition flex flex-col items-center">
            <div className="text-sm text-gray-500 font-semibold mb-2">
              Match 7 • Uttarakhand Premier League
            </div>
            <div className="flex items-center justify-center space-x-6 w-full mt-4">
              <div className="flex flex-col items-center">
                <img
                  src="/images/team-logo2.jfif"
                  alt="Pithoragarh Hawks"
                  className="w-16 h-16 rounded-full"
                />
                <span className="mt-2 font-bold text-lg">
                  Pithoragarh Hawks
                </span>
              </div>
              <span className="text-2xl font-extrabold text-orange-500">
                vs
              </span>
              <div className="flex flex-col items-center">
                <img
                  src="/images/team-logo.jpg"
                  alt="Nainital Tigers"
                  className="w-16 h-16 rounded-full"
                />
                <span className="mt-2 font-bold text-lg">Nainital Tigers</span>
              </div>
            </div>
            <div className="mt-6 w-full text-center text-gray-700">
              <div className="font-semibold text-xl">29th September</div>
              <div className="text-sm text-orange-600 mt-1">
                Match Starts at 9:30 AM
              </div>
            </div>
          </div>

          {/* Match 3 */}
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition flex flex-col items-center">
            <div className="text-sm text-gray-500 font-semibold mb-2">
              Match 10 • Uttarakhand Premier League
            </div>
            <div className="flex items-center justify-center space-x-6 w-full mt-4">
              <div className="flex flex-col items-center">
                <img
                  src="/images/team-logo.jpg"
                  alt="Nainital Tigers"
                  className="w-16 h-16 rounded-full"
                />
                <span className="mt-2 font-bold text-lg">Nainital Tigers</span>
              </div>
              <span className="text-2xl font-extrabold text-orange-500">
                vs
              </span>
              <div className="flex flex-col items-center">
                <img
                  src="/images/team-logo3.jpg"
                  alt="Tehri Titans"
                  className="w-16 h-16 rounded-full"
                />
                <span className="mt-2 font-bold text-lg">Tehri Titans</span>
              </div>
            </div>
            <div className="mt-6 w-full text-center text-gray-700">
              <div className="font-semibold text-xl">30th September</div>
              <div className="text-sm text-orange-600 mt-1">
                Match Starts at 9:30 AM
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="flex flex-col md:flex-row justify-center items-center py-10 bg-white text-black"
      >
        {/* Left Side: Contact Details */}
        <div className="w-full md:w-1/2 flex flex-col items-center text-center p-4 md:p-6">
          <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
          <p className="mb-2">
            <span className="text-orange-500">📍</span> Nainital, Uttarakhand
          </p>
          <p className="mb-4">
            <span className="text-orange-500">📞</span> +91-9876543210
          </p>
          <p className="mb-4 text-md">Follow us for latest updates!</p>
          <div className="flex justify-center space-x-4 text-xl">
            <a
              href="https://www.facebook.com/nainitaltigers"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/facebook-logo.jpg"
                alt="Facebook"
                className="w-7 h-7 opacity-70 hover:opacity-100 transition-opacity"
              />
            </a>
            <a
              href="https://www.instagram.com/nainitaltigers"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/insta-logo.jpg"
                alt="Instagram"
                className="w-7 h-7 opacity-70 hover:opacity-100 transition-opacity"
              />
            </a>
            <a
              href="https://www.twitter.com/nainitaltigers"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/twitter-logo.jpg"
                alt="Twitter"
                className="w-7 h-7 opacity-70 hover:opacity-100 transition-opacity"
              />
            </a>
          </div>
        </div>

        {/* Right Side: Join Us Form */}
        <div className="w-full md:w-1/3 p-4 md:p-6">
          <div id="join" className="bg-white p-6 rounded-2xl shadow-xl">
            <h1 className="text-2xl font-bold text-center mb-4">Join Us</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-medium text-sm mb-1">Name:</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border p-2 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block font-medium text-sm mb-1">Email:</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border p-2 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block font-medium text-sm mb-1">Phone:</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border p-2 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="Enter your phone number"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-orange-600 text-white py-2 text-sm rounded-md hover:bg-red-800 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-6 text-center">
        © 2025 Nainital Tigers. All Rights Reserved | Powered by UPL
      </footer>
    </div>
  );
}
