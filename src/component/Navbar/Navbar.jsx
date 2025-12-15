import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import { toast } from "react-toastify";
import PrivateRoute from "../../PrivateRoute/PrivateRoute";

const Navbar = () => {
  //AuthContext
  const { user, signOutFunc } = useContext(AuthContext);
  //SignOut 
   const handleSignOUt = ()=>{
        signOutFunc()
        .then(res=> {
            console.log(res)
             toast.success('signOut Successful')

        })
        .catch(e=>{
            console.log(e);
            toast.error(e.message)
        })}
  //

  const links = (
    <>
      <li className="text-[18px] font-semibold">
        <NavLink
          className={({ isActive }) =>
            `rounded-lg  mr-2 ${isActive ? "bg-purple-600" : "hover:bg-gray-700"}`
          }
          to="/"
        >
          Home
        </NavLink>
      </li>
        <li className="text-[18px] font-semibold">
        <NavLink
          className={({ isActive }) =>
            `rounded-lg  mr-2 ${isActive ? "bg-purple-600" : "hover:bg-gray-700"}`
          }
          to="/allreviews"
        >
          All Reviews
        </NavLink>
      </li>

      <li className="text-[18px] font-semibold">
        <NavLink
          className={({ isActive }) =>
            `rounded-lg  mr-2 ${isActive ? "bg-purple-600" : "hover:bg-gray-700"}`
          }
          to="/addreview"
        >
          Add Review
        </NavLink>
      </li>

      <li className="text-[18px] font-semibold">
        <NavLink
          className={({ isActive }) =>
            `rounded-lg  mb-1 ${isActive ? "bg-purple-600" : "hover:bg-gray-700"}`
          }
          to="/myreviews"
        >
          My Reviews
        </NavLink>
      </li>
     

      
    </>
  );


  return (
    <div className=" mx-auto">
      <div className="navbar shadow-sm mx-auto bg-green-500 p-3 text-white">
        <div className="navbar-start">
          <div className="dropdown z-10">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-black rounded-box z-1 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <div className="flex justify-center items-center">
            <img
              className="w-10 h-10 rounded-full mr-3"
              src="https://i.ibb.co.com/Q7WLXv7P/mainimagelocalfood.png"
              alt=""
            />
            <a className=" text-[18px] md:text-[28px] font-bold ">
              Food <span className="text-primary">Lovers</span>
            </a>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>

        {/* user set */}
        <div className="navbar-end">
          {user ? (
          <div>
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className=" m-1">
                <img
                  src={user?.photoURL || "https/no-image"}
                  className="w-10 h-10 rounded-full mx-auto"
                  referrerpolicy="no-referrer"
                  alt=""
                />
              </div>
              <div
                tabIndex="-1"
                className="dropdown-content menu bg-base-100 rounded-box  z-50   shadow-sm p-3"
              >
                <h2 className="text-xl font-semibold text-center text-black mt-3">
                  {user?.displayName}
                </h2>
                <p className=" font-semibold my-3 text-center text-black">{user?.email}</p>
              
                <button onClick={handleSignOUt} className="btn bg-blue-500">Sign Out</button>
              </div>
            </div>
          </div>
        ) : (
          <div className=" flex gap-4 navbar-end">
            <Link to="/resister" className="btn bg-transparent hover:bg-blue-600 text-white text-xs md:text-[18px] ">
              Resister
            </Link>
            <Link to="/login" className="btn bg-transparent hover:bg-blue-600 text-white text-xs md:text-[18px]">
              Login
            </Link>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
