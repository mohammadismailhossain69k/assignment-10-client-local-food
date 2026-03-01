import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, signOutFunc } = useContext(AuthContext);

  const handleSignOUt = () => {
    signOutFunc()
      .then(() => toast.success("Signed out successfully"))
      .catch((e) => toast.error(e.message));
  };

  // Modern Navigation Link Styles
  const navLinkStyles = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition-all duration-300 font-semibold tracking-wide ${
      isActive
        ? "bg-cyan-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.5)]"
        : "text-slate-200 hover:text-cyan-400 hover:bg-white/5"
    }`;

  const links = (
    <>
      <li>
        <NavLink className={navLinkStyles} to="/">
          Home
        </NavLink>
      </li>
      <li>
        <NavLink className={navLinkStyles} to="/allreviews">
          All Foods
        </NavLink>
      </li>
      <li>
        <NavLink className={navLinkStyles} to="/addreview">
          Add Review
        </NavLink>
      </li>
      <li>
        <NavLink className={navLinkStyles} to="/myreviews">
          My Reviews
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="sticky top-0 z-50 w-full mx-auto ">
      {/* Professional Dark Glass Navbar */}
      <div className="navbar w-full mx-auto bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 shadow-[0_20px_50px_rgba(0,0,0,0.3)]  px-5 text-white ">
        {/* Logo Section */}
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost p-0 mr-3 text-cyan-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-4 z-[1] p-3 shadow-2xl bg-slate-900 border border-slate-700 rounded-xl w-60"
            >
              {links}
            </ul>
          </div>

          <Link to="/" className="flex items-center gap-3 group">
            <div className="p-1 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full group-hover:rotate-12 transition-transform duration-300">
              <img
                className="w-9 h-9 rounded-full bg-white p-0.5"
                src="https://i.ibb.co.com/Q7WLXv7P/mainimagelocalfood.png"
                alt="Logo"
              />
            </div>
            <span className="text-xl md:text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Food <span className="text-cyan-400">Lovers</span>
            </span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal p-0 gap-1">{links}</ul>
        </div>

        {/* User Actions */}
        <div className="navbar-end gap-4">
          {user ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="avatar hover:scale-105 transition-transform"
              >
                <div className="w-11 rounded-full ring ring-cyan-500/30 ring-offset-2 ring-offset-slate-900">
                  <img src={user?.photoURL || "https://i.ibb.co/vL0Z69v/user.png"} alt="User" />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="mt-4 z-[1] p-5 shadow-2xl menu menu-sm dropdown-content bg-slate-900 border border-slate-700 rounded-2xl w-64"
              >
                <div className="flex flex-col items-center pb-4 border-b border-slate-700 mb-2">
                  <p className="text-base font-bold text-white">{user?.displayName}</p>
                  <p className="text-xs text-slate-400">{user?.email}</p>
                </div>
                <li>
                  <button
                    onClick={handleSignOUt}
                    className="btn btn-sm bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border-none mt-2 transition-all"
                  >
                    Sign Out
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-slate-300 hover:text-white font-medium transition-colors hidden sm:block"
              >
                Log In
              </Link>
              <Link
                to="/resister"
                className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2 rounded-xl font-bold shadow-lg shadow-cyan-900/20 transition-all active:scale-95"
              >
                Register Now
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
