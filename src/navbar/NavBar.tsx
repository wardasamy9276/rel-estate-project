import { useState } from "react";
import { Menu } from "@headlessui/react";
import { Menu as MenuIcon } from "lucide-react";
import SearchBar from "../navbar/SearchBar";
import { MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { Link } from "react-router-dom";

const menuItems = [
  { id: 1, label: "home", to: "/" },
  { id: 2, label: "about", to: "/about" },
  { id: 3, label: "services", to: "/services" },
  { id: 4, label: "properties", to: "/properties" },
  { id: 5, label: "agents", to: "/agents" },
  { id: 6, label: "testimonials", to: "/testimonials" },
  { id: 7, label: "faq", to: "/faq" },
  { id: 8, label: "contact", to: "/contact" },
  { id: 9, label: "careers", to: "/careers" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-100 p-4 flex flex-col sm:flex-row justify-between items-center gap-3 relative">
      {/* Logo and Hamburger */}
      <div className="w-full flex justify-between items-center">
        <Link to="/page">
          <h1 className="text-3xl font-bold text-amber-600 capitalize">
            realestate
          </h1>
        </Link>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 bg-white rounded shadow flex items-center sm:hidden"
        >
          <MenuIcon className="w-6 h-6" />
        </button>
      </div>

      {/* Search Bar */}
      <div className="w-full flex justify-center mt-3 sm:mt-0">
        <div className="w-full sm:w-1/2 lg:w-1/1 ">
          <SearchBar />
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          className="w-full mt-2 flex flex-col
         bg-white border rounded shadow-lg z-50 text-center p-6 gap-3"
        >
          {menuItems.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="
               hover:text-amber-700    rounded capitalize"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}

      {/* Desktop Menu */}
      <Menu as="div" className="hidden sm:block relative">
        <MenuButton
          className="p-2 bg-white rounded
         shadow flex items-center"
        >
          <MenuIcon className="w-6 h-6" />
        </MenuButton>

        <MenuItems
          className="absolute right-0 mt-2 w-60
         bg-white flex flex-col z-50 text-center 
         shadow-md border rounded-lg"
        >
          {menuItems.map((item) => (
            <MenuItem key={item.id}>
              <Link
                to={item.to}
                className="block px-4 py-2 rounded capitalize
                 text-gray-900 transition-colors
                  hover:bg-amber-900 
                  hover:text-[#ffffff]
        focus:text-[#ddd]
                   active:text-[#ddd]"
              >
                {item.label}
              </Link>
            </MenuItem>
          ))}
        </MenuItems>
      </Menu>
    </nav>
  );
}
