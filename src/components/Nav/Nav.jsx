import { NavLink } from "react-router";
import {
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarToggle,
  Dropdown,
  DropdownItem,
} from "flowbite-react";

export default function Nav() {
  const navLinkClass = ({ isActive }) =>
    `block py-2 md:py-0 text-[clamp(16px,3vw,22px)] font-medium uppercase underline-offset-10 hover:underline hover:decoration-3 hover:decoration-amber-500 ${
      isActive ? "underline decoration-3 decoration-amber-500" : ""
    }`;

  return (
    <Navbar
      fluid
      className="shadow-md px-[40px] md:px-[50px] lg:px-[80px] xl:px-[300px] py-4"
    >
      <NavbarBrand as={NavLink} to="/">
        <img
          src="https://assets.nicepagecdn.com/d2cc3eaa/6374224/images/logo-hostig.png"
          alt="logo"
          className="w-45 md:w-60 lg:w-65"
        />
      </NavbarBrand>

      <NavbarToggle />

      <NavbarCollapse
        theme={{
          list: "mt-4 flex flex-col gap-3 rounded-lg bg-gray-50 p-4 md:mt-0 md:flex-row items-center md:gap-6 md:space-x-0 md:bg-transparent md:p-0",
        }}
      >
        <NavLink to="/" className={navLinkClass}>
          Home
        </NavLink>

        <div className="py-2 md:py-0 text-[clamp(16px,3vw,22px)] font-medium uppercase underline-offset-10 hover:underline hover:decoration-3 hover:decoration-amber-500">
          <Dropdown label="Pages" inline trigger="hover">
            <DropdownItem as={NavLink} to="/about">
              About
            </DropdownItem>
            <DropdownItem as={NavLink} to="/landing">
              Landing
            </DropdownItem>
            <DropdownItem as={NavLink} to="/our-team">
              Our Team
            </DropdownItem>
          </Dropdown>
        </div>

        <NavLink to="/contact" className={navLinkClass}>
          Contact
        </NavLink>
      </NavbarCollapse>
    </Navbar>
  );
}
