import React from "react";
import { LuSearch } from "react-icons/lu";
import { IoNotificationsOutline } from "react-icons/io5";

const Navbar = () => {
  return (
    <div className="fixed top-0 right-0 w-[80%] z-50 backdrop-blur-md bg-transparent  border-b border-white/20">
      
      <div className="flex items-center h-16 px-6 relative">

        {/* CENTER SEARCH */}
        <div className="absolute left-1/2 -translate-x-1/2 border border-white rounded-lg">
          <div className="flex items-center bg-white rounded-lg gap-2 px-4 py-2 shadow ">
            <LuSearch />
            <input
              type="text"
              placeholder="Search Anything"
              className="outline-none bg-transparent"
            />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="ml-auto flex items-center gap-4">
         
          <h1 className="font-medium">Codesvista</h1>
          <img
            src="https://t4.ftcdn.net/jpg/05/11/55/91/360_F_511559113_UTxNAE1EP40z1qZ8hIzGNrB0LwqwjruK.jpg"
            alt="profile"
            className="w-10 h-10 rounded-full"/>

           <IoNotificationsOutline size={22} />
        </div>

      </div>
    </div>
  );
};

export default Navbar;