import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaGripLines } from "react-icons/fa";
import { useSelector } from 'react-redux';
import SearchBar from '../SearchBar/SearchBar';


const Navbar = () => {
  const links = [
    {
      title: "Home",
      link: "/",
    },
    {
      title: "About Us",
      link: "/about-us",
    },
    {
      title: "All Books",
      link: "/all-books",
    },
    {
      title: "Cart",
      link: "/cart",
    },
    {
      title: "Profile",
      link: "/profile",
    },
    {
      title: "Admin Profile",
      link: "/profile",
    },
  ];

  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);
  // Conditionally remove "All Books" and "Cart" links if not logged in
  if (isLoggedIn === false) {
    links.splice(3, 3); // Remove "Cart" and "Profile" links
  }

  if (isLoggedIn == true && role === "admin") {
    links.splice(4, 1); // Remove "Cart" and "Profile" links
  }
  if (isLoggedIn == true && role === "user") {
    links.splice(5, 1); // Remove "Cart" and "Profile" links
  }
  

  const [mobileNav, setMobileNav] = useState("hidden");

  const toggleMobileNav = () => setMobileNav(mobileNav === "hidden" ? "block" : "hidden");

  return (
    <>
      <nav className="z-50 relative flex bg-zinc-800 text-white px-8 py-2 items-center justify-between">
        <div className="flex items-center">
          <img
            className="h-10 "
            src="./yfl.png"
            alt="logo"
          />
          <h1 className="text-2xl font-semibold">BookTunnel</h1>
        </div>

         <div className="hidden md:block w-[300px]">
    <SearchBar />
  </div>
        <div className="nav-links-bookheaven block md:flex items-center gap-4">
          <div className="hidden md:flex gap-4">
            {links.map((item, i) => (
              <div className="flex items-center">
                {item.title=== "Profile" || item.title=== "Admin Profile"? (
                    <Link to={item.link} className="text-xl font-semibold border border-white-500 rounded text-white hover:bg-white hover:text-zinc-800 transition-all duration-300" key={i} >
                        {item.title}{" "}
                    </Link>
                ): (
                    <Link to={item.link} className="hover:text-blue-500 transition-all duration-300" key={i} >
                        {item.title}{" "}
                    </Link>
                )
            }
              </div>
            ))}
          </div>

          {/* Conditionally render LogIn/SignUp buttons */}
          {isLoggedIn === false && (
            <div className="hidden md:flex gap-4">
              <Link
                to="/LogIn"
                className=" p-1 text-xl font-semibold border border-blue-500 rounded text-white hover:bg-white hover:text-zinc-800 transition-all duration-300"
              >
                LogIn
              </Link>
              <Link
                to="/SignUp"
                className=" p-1 text-xl font-semibold bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
              >
                SignUp
              </Link>
            </div>
          )}

          <button
            className="block md:hidden text-white text-2xl hover:text-zinc-400"
            onClick={toggleMobileNav}
          >
            <FaGripLines />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`${mobileNav} bg-zinc-800 h-[50vh] absolute top-0 left-0 w-full z-40 flex flex-col items-center justify-between`}
      >
        {links.map((item, i) => (
          <Link
            to={item.link}
            className="text-white text-2xl mb-4 font-semibold hover:text-orange-500 transition-all duration-300"
            key={i}
            onClick={toggleMobileNav}
          >
            {item.title}{" "}
          </Link>
        ))}

        {/* Conditionally render LogIn/SignUp buttons on mobile */}
        {isLoggedIn === false && (
          <>
            <Link
              to="/LogIn"
              className="px-8 py-2 mb-8 text-3xl font-semibold border border-blue-500 rounded text-white hover:bg-white hover:text-zinc-800 transition-all duration-300"
            >
              LogIn
            </Link>
            <Link
              to="/SignUp"
              className="px-8 py-2 mb-8 text-3xl font-semibold bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
            >
              SignUp
            </Link>
          </>
        )}
      </div>
    </>
  );
};

export default Navbar;
