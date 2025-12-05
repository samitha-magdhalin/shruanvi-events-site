import React, { useState, useEffect } from "react";
import {
  Leaf,
  Heart,
  Users,
  Building2,
  GraduationCap,
  Gift,
  Calendar,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Send
} from "lucide-react";

const App = () => {
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    packageType: "",
    date: "",
    guests: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [floatingLeaves, setFloatingLeaves] = useState([]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    const leaves = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 10
    }));
    setFloatingLeaves(leaves);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // <-- Replace with your Google Apps Script URL -->
  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzYuE7wZSBiBTedSxFJph692Qt8m6uAZt1K1y2JUrSwSDFpBuPFBxClnmEbtSQXd4o8rw/exec";
  
 const handleBookingSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bookingForm),
    });

    setSubmitted(true);
    alert("Booking submitted successfully!");

    // Clear form after submit
    setBookingForm({
      name: "",
      email: "",
      phone: "",
      eventType: "",
      packageType: "",
      date: "",
      guests: "",
      message: "",
    });

  } catch (error) {
    console.error(error);
    alert("Something went wrong. Please try again.");
  }
};

  const packages = [
    {
      name: "Green Birthday Package",
      price: "₹999 - ₹5000",
      icon: <Sparkles className="w-8 h-8" />,
      features: [
        "Eco-friendly decorations",
        "Reusable fairy lights",
        "Plant sapling return gifts",
        "Paper flowers",
        "Bamboo frames"
      ],
      color: "from-green-400 to-emerald-500"
    },
    {
      name: "Eco Baby Shower",
      price: "₹1500 - ₹4000",
      icon: <Heart className="w-8 h-8" />,
      features: [
        "Fabric drapes",
        "Terracotta pots",
        "Jute decorations",
        "Seed paper bookmarks",
        "Natural backdrops"
      ],
      color: "from-pink-400 to-rose-500"
    },
    {
      name: "School/College Green Event",
      price: "₹1000 - ₹5000",
      icon: <GraduationCap className="w-8 h-8" />,
      features: [
        "Large-scale eco setups",
        "Cloth backdrops",
        "Bamboo structures",
        "Bulk eco return gifts",
        "Zero plastic"
      ],
      color: "from-blue-400 to-cyan-500"
    }
  ];

  const services = [
    { icon: <Users className="w-6 h-6" />, title: "Individual Events", desc: "Birthdays, Weddings, Baby Showers" },
    { icon: <Building2 className="w-6 h-6" />, title: "Corporate Events", desc: "Office parties, Product launches" },
    { icon: <GraduationCap className="w-6 h-6" />, title: "Institutional", desc: "School events, Fests, Exhibitions" }
  ];

  const ecoFeatures = [
    "Fabric drapes (no plastic)",
    "Reusable fairy lights",
    "Jute ropes & crafts",
    "Paper flowers",
    "Bamboo frames",
    "Cloth backdrops",
    "Terracotta planters"
  ];

  const returnGifts = [
    "Plant saplings",
    "Seed paper bookmarks",
    "Seed pens & pencils",
    "Jute goodie bags",
    "Handmade soaps",
    "Eco-friendly candles"
  ];

  const games = {
    "Family Gatherings / Community Events": [
      "Musical Chairs",
      "Passing the Ball",
      "Balloon Bursting",
      "Dog & Bone",
      "Lemon & Spoon Race"
    ],
    "Birthday Parties (Kids & Adults)": [
      "Pin the Tail",
      "Balloon Balance Race",
      "Freeze Dance",
      "Cup Stacking Challenge",
      "Ring Toss",
      "Magic Show Mini Games",
      "Chocolate Eating Challenge"
    ],
    "Weddings / Receptions / Mehendi Events": [
      "Couple Compatibility Quiz",
      "Find the Ring (Fun Water Game)",
      "Paper Dance",
      "Shoe Game",
      "Who Knows the Couple Better?"
    ],
    "College / School Events": [
      "Open Mic (Singing/Dance/Comedy)",
      "Minute-to-Win-It Games",
      "Debate / Rapid Fire Game",
      "Flag Relay Race",
      "Group Quiz Competitions"
    ],
    "Others Games": [
      "Cup Pyramid Challenge",
      "Ping Pong Bounce",
      "Stack the Dice",
      "Cookie Face Game",
      "Blow the Cups Game"
    ],
    "Special Event Games": [
      "Shruanvi Fun Carnival Games",
      "Shruanvi Family Bonding Games",
      "Shruanvi Corporate Energizer Activities",
      "Shruanvi Kids Adventure Games"
    ]
  };

  return (
    <div
      className={`min-h-screen relative overflow-hidden transition-colors duration-500 ${
        darkMode ? "bg-gradient-to-br from-gray-900 via-green-900 to-gray-800" : "bg-gradient-to-br from-green-50 via-white to-emerald-50"
      }`}
    >
      {/* floating leaves */}
      {floatingLeaves.map((leaf) => (
        <div
          key={leaf.id}
          className={`absolute pointer-events-none transition-colors duration-500 ${
            darkMode ? "text-green-300 opacity-10" : "text-green-400 opacity-20"
          }`}
          style={{
            left: `${leaf.left}%`,
            animation: `float ${leaf.duration}s ease-in-out infinite`,
            animationDelay: `${leaf.delay}s`,
            top: "-50px"
          }}
        >
          <Leaf className="w-8 h-8" />
        </div>
      ))}

      {/* NAV */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? (darkMode ? "bg-gray-900/95 backdrop-blur-md shadow-lg" : "bg-white/95 backdrop-blur-md shadow-lg") : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="/placeholder.png" alt="logo" className="w-14 h-14 object-contain" onError={(e)=>{e.target.style.display='none'}} />
            <div>
              <h1 className={`text-2xl font-bold ${darkMode ? "text-green-300" : "text-green-800"}`}>Shruanvi Events</h1>
              <p className={`text-xs ${darkMode ? "text-green-400" : "text-green-600"}`}>Celebrations that Care for the Earth</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full transition-colors ${darkMode ? "bg-yellow-400 text-gray-900" : "bg-gray-800 text-yellow-300"}`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>

            <div className="hidden md:flex gap-6">
              {["Home", "Packages", "Services", "Games", "Book Now"].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    const id = item.toLowerCase().replace(" ", "-");
                    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`font-medium ${darkMode ? "text-gray-300 hover:text-green-400" : "text-gray-700 hover:text-green-600"}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-fadeInUp">
            <h2 className={`text-5xl md:text-6xl font-bold mb-6 ${darkMode ? "text-green-300" : "text-green-800"}`}>
              Celebrate with{" "}
              <span className={`block text-transparent bg-clip-text ${darkMode ? "bg-gradient-to-r from-green-300 to-emerald-400" : "bg-gradient-to-r from-green-500 to-emerald-600"}`}>
                Purpose & Joy
              </span>
            </h2>
            <p className={`text-lg mb-8 max-w-2xl mx-auto ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
              Premium event planning that's kind to the planet. Every celebration, a step towards sustainability.
            </p>
            <button
              onClick={() => document.getElementById("book-now")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2 mx-auto"
            >
              Start Planning <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* service cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {services.map((s, i) => (
              <div key={i} className={`p-6 rounded-2xl shadow-lg transform hover:-translate-y-2 transition-all ${darkMode ? "bg-gray-800/50" : "bg-white/90"}`}>
                <div className="bg-gradient-to-br from-green-400 to-emerald-500 w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-4 mx-auto">
                  {s.icon}
                </div>
                <h3 className={`text-xl font-bold mb-2 ${darkMode ? "text-gray-100" : "text-gray-800"}`}>{s.title}</h3>
                <p className={darkMode ? "text-gray-400" : "text-gray-600"}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className={`py-16 px-6 ${darkMode ? "bg-gray-800/30" : "bg-white/50"}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className={`text-4xl font-bold mb-2 ${darkMode ? "text-green-300" : "text-green-800"}`}>Our Green Packages</h2>
            <p className={darkMode ? "text-gray-400" : "text-gray-600"}>Thoughtfully designed for every celebration</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <div key={i} className={`rounded-2xl shadow-xl overflow-hidden ${darkMode ? "bg-gray-800" : "bg-white"}`}>
                <div className={`p-6 text-white bg-gradient-to-br ${pkg.color}`}>
                  <div className="mb-3">{pkg.icon}</div>
                  <h3 className="text-2xl font-bold mb-1">{pkg.name}</h3>
                  <p className="text-xl font-bold">{pkg.price}</p>
                </div>
                <div className="p-6">
                  <ul className="space-y-3">
                    {pkg.features.map((f, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                        <span className={darkMode ? "text-gray-300" : "text-gray-700"}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => {
                      setBookingForm((p) => ({ ...p, packageType: pkg.name }));
                      document.getElementById("book-now")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full mt-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                  >
                    Choose Package
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ECO FEATURES */}
      <section id="services" className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-4xl font-bold mb-8 text-center ${darkMode ? "text-green-300" : "text-green-800"}`}>Eco-Friendly Elements</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className={`p-6 rounded-2xl ${darkMode ? "bg-gradient-to-br from-green-900/20 to-emerald-900/10" : "bg-gradient-to-br from-green-50 to-emerald-50"}`}>
              <h3 className={`text-2xl font-bold mb-4 ${darkMode ? "text-green-300" : "text-green-800"}`}><Leaf className="w-6 h-6 inline-block mr-2"/>Sustainable Decorations</h3>
              <div className="grid grid-cols-2 gap-3">
                {ecoFeatures.map((f, i) => (
                  <div key={i} className={`p-3 rounded-lg ${darkMode ? "bg-gray-800/60" : "bg-white/80"}`}>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <p className={darkMode ? "text-gray-300 text-sm" : "text-gray-700 text-sm"}>{f}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`p-6 rounded-2xl ${darkMode ? "bg-gradient-to-br from-pink-900/20 to-rose-900/10" : "bg-gradient-to-br from-pink-50 to-rose-50"}`}>
              <h3 className={`text-2xl font-bold mb-4 ${darkMode ? "text-pink-300" : "text-pink-800"}`}><Gift className="w-6 h-6 inline-block mr-2"/>Return Gifts</h3>
              <div className="grid grid-cols-2 gap-3">
                {returnGifts.map((g, i) => (
                  <div key={i} className={`p-3 rounded-lg ${darkMode ? "bg-gray-800/60" : "bg-white/80"}`}>
                    <div className="flex items-center gap-2">
                      <Heart className="w-5 h-5 text-pink-600" />
                      <p className={darkMode ? "text-gray-300 text-sm" : "text-gray-700 text-sm"}>{g}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GAMES */}
      <section id="games" className={`py-16 px-6 ${darkMode ? "bg-gray-900/10" : "bg-white/60"}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className={`text-4xl font-bold ${darkMode ? "text-green-300" : "text-green-800"}`}>Games & Activities</h2>
            <p className={darkMode ? "text-gray-400" : "text-gray-600"}>Fun activities for every event — family, birthday, wedding, school & corporate.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(games).map(([category, list], i) => (
              <div key={i} className={`p-6 rounded-2xl shadow-lg ${darkMode ? "bg-gray-800/50" : "bg-white/90"}`}>
                <h3 className={`text-xl font-bold mb-4 ${darkMode ? "text-green-300" : "text-green-800"}`}>{category}</h3>
                <ul className="list-disc pl-5 space-y-2">
                  {list.map((g, idx) => (
                    <li key={idx} className={darkMode ? "text-gray-300" : "text-gray-700"}>{g}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section id="book-now" className={`py-16 px-6 ${darkMode ? "bg-gradient-to-br from-gray-800 to-green-900/10" : "bg-gradient-to-br from-green-50 to-emerald-100"}`}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <Calendar className={`w-16 h-16 mx-auto mb-4 ${darkMode ? "text-green-400" : "text-green-600"}`} />
            <h2 className={`text-3xl font-bold mb-2 ${darkMode ? "text-green-300" : "text-green-800"}`}>Book Your Event</h2>
            <p className={darkMode ? "text-gray-400" : "text-gray-600"}>Let's create something beautiful together</p>
          </div>

          {submitted ? (
            <div className={`p-6 rounded-2xl shadow-2xl text-center ${darkMode ? "bg-gray-800" : "bg-white"}`}>
              <CheckCircle className="w-14 h-14 text-green-500 mx-auto mb-3" />
              <h3 className={`text-2xl font-bold ${darkMode ? "text-green-300" : "text-green-800"}`}>Booking Received! 🌿</h3>
              <p className={darkMode ? "text-gray-400" : "text-gray-600"}>We'll contact you shortly to discuss your eco-friendly celebration.</p>
            </div>
          ) : (
            <div className={`p-6 rounded-2xl shadow-2xl ${darkMode ? "bg-gray-800" : "bg-white"}`}>
              <form onSubmit={handleBookingSubmit}>
                <div className="grid md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Your Name" value={bookingForm.name} onChange={(e)=>setBookingForm({...bookingForm, name:e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:outline-none ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200 text-gray-900"}`} />
                  <input type="email" placeholder="Email" value={bookingForm.email} onChange={(e)=>setBookingForm({...bookingForm, email:e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:outline-none ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200 text-gray-900"}`} />
                  <input type="tel" placeholder="Phone" value={bookingForm.phone} onChange={(e)=>setBookingForm({...bookingForm, phone:e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:outline-none ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200 text-gray-900"}`} />
                  <select value={bookingForm.eventType} onChange={(e)=>setBookingForm({...bookingForm, eventType:e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:outline-none ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200 text-gray-900"}`}>
                    <option value="">Event Type</option>
                    <option>Birthday Party</option>
                    <option>Wedding</option>
                    <option>Baby Shower</option>
                    <option>Corporate Event</option>
                    <option>School/College Event</option>
                    <option>Other</option>
                  </select>
                  <select value={bookingForm.packageType} onChange={(e)=>setBookingForm({...bookingForm, packageType:e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:outline-none ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200 text-gray-900"}`}>
                    <option value="">Select Package</option>
                    <option>Green Birthday Package</option>
                    <option>Eco Baby Shower</option>
                    <option>School/College Green Event</option>
                    <option>Custom Package</option>
                  </select>
                  <input type="date" value={bookingForm.date} onChange={(e)=>setBookingForm({...bookingForm, date:e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:outline-none ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200 text-gray-900"}`} />
                  <input type="number" placeholder="Expected Guests" value={bookingForm.guests} onChange={(e)=>setBookingForm({...bookingForm, guests:e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:outline-none ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200 text-gray-900"}`} />
                </div>

                <textarea placeholder="Tell us about your event..." value={bookingForm.message} onChange={(e)=>setBookingForm({...bookingForm, message:e.target.value})}
                  className={`w-full mt-4 p-3 border rounded-lg focus:outline-none ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200 text-gray-900"}`} rows="4" />

                <button type="submit" className="w-full mt-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2">
                  Submit Booking <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`py-8 px-6 ${darkMode ? "bg-gray-900 text-white" : "bg-green-900 text-white"}`}>
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <img src="/placeholder.png" alt="logo" className="w-10 h-10 object-contain" onError={(e)=>{e.target.style.display='none'}} />
            <h3 className="text-2xl font-bold">Shruanvi Events & Creations</h3>
          </div>
          <p className={`mb-2 ${darkMode ? "text-green-300" : "text-green-200"}`}>Celebrations that Care for the Earth</p>
          <p className="text-sm">© {new Date().getFullYear()} Shruanvi Events</p>
        </div>
      </footer>

      {/* WhatsApp chat button - replace number */}
      <a
        href={`https://wa.me/+918660840894`} // replace WHATSAPP_NUMBER with e.g. 919876543210
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 p-3 rounded-full shadow-lg bg-green-600 text-white"
      >
        Chat on WhatsApp
      </a>
    </div>
  );
};

export default App;

