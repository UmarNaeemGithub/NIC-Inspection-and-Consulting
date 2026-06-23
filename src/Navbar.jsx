import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <div className="sticky top-0 left-0 z-50 bg-white shadow-md">

        <div className="flex items-center justify-between px-4 md:px-8 lg:px-10 py-4">

          {/* LOGO */}
          <img
            src="https://nic-pruefstelle.de/wp-content/uploads/2025/07/NIC_gmbh_logo_dunkel_400x.webp"
            alt="logo"
            className="w-24 md:w-28"
          />

          {/* DESKTOP NAV */}
          <nav className="hidden xl:flex items-center gap-8">

            <Link
              to="/startseite"
              className="text-blue-600 underline underline-offset-4 text-base"
            >
              Startseite
            </Link>

            <a
              href="#"
              className="text-gray-600 hover:text-blue-600 hover:underline underline-offset-4 text-base transition"
            >
              Leistungen
            </a>

            <Link
              to="/preise"
              className="text-gray-600 hover:text-blue-600 hover:underline underline-offset-4 text-base transition"
            >
              Preise
            </Link>

            <a
              href="#"
              className="text-gray-600 hover:text-blue-600 hover:underline underline-offset-4 text-base transition"
            >
              Kundenstimmen
            </a>

            <a
              href="#"
              className="text-gray-600 hover:text-blue-600 hover:underline underline-offset-4 text-base transition"
            >
              Kontakt & Anfahrt
            </a>

            <a
              href="#"
              className="text-gray-600 hover:text-blue-600 hover:underline underline-offset-4 text-base transition"
            >
              Über uns
            </a>
          </nav>

          {/* DESKTOP BUTTON */}
          <Link to="/termin" className="hidden xl:block">
            <button className="bg-sky-900 text-white px-5 py-3 rounded-xl shadow-md hover:bg-blue-500 transition">
              
              <div className="flex items-center gap-3">

                <svg
                  aria-hidden="true"
                  height={20}
                  width={20}
                  className="fill-white"
                  viewBox="0 0 448 512"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M400 64h-48V12c0-6.627-5.373-12-12-12h-40c-6.627 0-12 5.373-12 12v52H160V12c0-6.627-5.373-12-12-12h-40c-6.627 0-12 5.373-12 12v52H48C21.49 64 0 85.49 0 112v352c0 26.51 21.49 48 48 48h352c26.51 0 48-21.49 48-48V112c0-26.51-21.49-48-48-48zm-6 400H54a6 6 0 0 1-6-6V160h352v298a6 6 0 0 1-6 6zm-52.849-200.65L198.842 404.519c-4.705 4.667-12.303 4.637-16.971-.068l-75.091-75.699c-4.667-4.705-4.637-12.303.068-16.971l22.719"></path>
                </svg>

                <span>Termin Buchen</span>
              </div>
            </button>
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="xl:hidden text-black"
          >
            {openMenu ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {openMenu && (
          <div className="xl:hidden bg-white border-t border-gray-200 shadow-lg">

            <div className="flex flex-col px-6 py-5 gap-5">

              <Link
                to="/startseite"
                onClick={() => setOpenMenu(false)}
                className="text-blue-600 font-medium"
              >
                Startseite
              </Link>

              <a
                href="#"
                onClick={() => setOpenMenu(false)}
                className="text-gray-700"
              >
                Leistungen
              </a>

              <Link
                to="/preise"
                onClick={() => setOpenMenu(false)}
                className="text-gray-700"
              >
                Preise
              </Link>

              <a
                href="#"
                onClick={() => setOpenMenu(false)}
                className="text-gray-700"
              >
                Kundenstimmen
              </a>

              <a
                href="#"
                onClick={() => setOpenMenu(false)}
                className="text-gray-700"
              >
                Kontakt & Anfahrt
              </a>

              <a
                href="#"
                onClick={() => setOpenMenu(false)}
                className="text-gray-700"
              >
                Über uns
              </a>

              {/* MOBILE BUTTON */}
              <Link
                to="/termin"
                onClick={() => setOpenMenu(false)}
              >
                <button className="bg-sky-900 text-white w-full py-3 rounded-xl mt-2 hover:bg-blue-500 transition">
                  Termin Buchen
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;