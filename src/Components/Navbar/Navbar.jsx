import React, { useRef, useState } from 'react';
import './Navbar.css';
import menu_open from './menu_open.png';
import menu_close from './menu_close.png';
import AnchorLink from 'react-anchor-link-smooth-scroll';

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef();

  const openMenu = () => {
    menuRef.current.style.right = "0";
    setIsMenuOpen(true);
  };

  const closeMenu = () => {
    menuRef.current.style.right = "-350px";
    setIsMenuOpen(false);
  };

  return (
    <div className='navbar'>
      <h1>SUPRIYA</h1>

      {/* Show hamburger only when menu is closed */}
      {!isMenuOpen && (
        <img src={menu_open} onClick={openMenu} alt="Open Menu" className='nav-mob-open' />
      )}

      <ul ref={menuRef} className="nav-menu">
        {/* Show close icon only when menu is open */}
        {isMenuOpen && (
          <img src={menu_close} onClick={closeMenu} alt="Close Menu" className="nav-mob-close" />
        )}

        {["home", "about", "services", "portfolio", "contact"].map((item) => (
          <li key={item} className={menu === item ? "active" : ""}>
            <AnchorLink
              className='anchor-link'
              offset={50}
              href={`#${item === "portfolio" ? "work" : item}`}
            >
              <p onClick={() => {
                setMenu(item);
                closeMenu(); // Close menu on selection
              }}>
                {item === "about" ? "About Me" : item.charAt(0).toUpperCase() + item.slice(1)}
              </p>
            </AnchorLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Navbar;