import React from "react";
import github from "../assets/github.png";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 pt-16 pb-8 border-t border-slate-800">
      <div className="w-11/12 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 px-4">
        {/* Brand Section */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span className="text-cyan-500 text-3xl">🍕</span> FoodLover
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Discover the best local delicacies and share your culinary experiences with the world.
            Your ultimate guide to authentic flavors.
          </p>
          <div className="flex gap-4 pt-2">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:scale-110 transition-transform"
            >
              <img
                src={github}
                className="invert w-6 h-6 opacity-70 hover:opacity-100"
                alt="GitHub"
              />
            </a>
            <a
              href="#"
              className="hover:text-cyan-500 hover:scale-110 transition-all text-slate-400"
            >
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
              </svg>
            </a>
            <a
              href="#"
              className="hover:text-cyan-500 hover:scale-110 transition-all text-slate-400"
            >
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
              </svg>
            </a>
          </div>
        </div>

        {/* Services Section */}
        <div className="flex flex-col space-y-4">
          <h6 className="text-white font-bold uppercase tracking-widest text-xs">Services</h6>
          <nav className="flex flex-col space-y-2 text-sm">
            <a className="hover:text-cyan-400 transition-colors cursor-pointer">
              Fresh Food Delivery
            </a>
            <a className="hover:text-cyan-400 transition-colors cursor-pointer">
              Local Restaurant Guide
            </a>
            <a className="hover:text-cyan-400 transition-colors cursor-pointer">
              Catering Marketing
            </a>
            <a className="hover:text-cyan-400 transition-colors cursor-pointer">
              Food Advertisement
            </a>
          </nav>
        </div>

        {/* Quick Links Section */}
        <div className="flex flex-col space-y-4">
          <h6 className="text-white font-bold uppercase tracking-widest text-xs">Company</h6>
          <nav className="flex flex-col space-y-2 text-sm">
            <Link to="/" className="hover:text-cyan-400 transition-colors">
              Home
            </Link>
            <Link to="/allreviews" className="hover:text-cyan-400 transition-colors">
              Explore All Food
            </Link>
            <Link to="/addfood" className="hover:text-cyan-400 transition-colors">
              Add Your Food
            </Link>
            <a className="hover:text-cyan-400 transition-colors cursor-pointer">Contact Support</a>
          </nav>
        </div>

        {/* Newsletter / Static Field Section */}
        <div className="flex flex-col space-y-4">
          <h6 className="text-white font-bold uppercase tracking-widest text-xs">Stay Updated</h6>
          <p className="text-xs text-slate-500">Subscribe to get the latest food reviews.</p>
          <div className="flex flex-col space-y-2">
            <input
              type="email"
              placeholder="Email address"
              className="bg-slate-900 border border-slate-700 px-4 py-2 rounded-lg focus:outline-none focus:border-cyan-500 text-sm"
            />
            <button className="bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold py-2 rounded-lg transition-all shadow-lg shadow-cyan-900/20">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-11/12 mx-auto mt-16 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} FoodLover Community. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Terms of Service
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Cookie Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
