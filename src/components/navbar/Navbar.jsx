import { useState } from "react";
import { links } from "../../Data";
import { NavLink } from "react-router";
import { RiCloseLine, RiMenuLine } from "react-icons/ri";
import './navbar.css';

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className='nav'>
      <div className={`nav-menu ${showMenu ? 'show-menu' : ''}`}>
        <ul className='nav-list grid'>
          {links.map(({ name, icon, path }, index) => {
            return (
              <li className="nav-item" key={index}>
                <NavLink
                  to={path}
                  className={({ isActive }) =>
                    isActive ? 'nav-link active-nav' : 'nav-link'
                  }
                  onClick={() => setShowMenu(false)}
                >
                  {icon}
                  <h3 className="nav-name">{name}</h3>
                </NavLink>
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          className='nav-close'
          aria-label="Close navigation menu"
          onClick={() => setShowMenu(false)}
        >
          <RiCloseLine />
        </button>
      </div>

      <button
        type="button"
        className='nav-toggle'
        aria-label="Open navigation menu"
        aria-expanded={showMenu}
        onClick={() => setShowMenu(true)}
      >
        <RiMenuLine />
      </button>
    </nav>
  );
};

export default Navbar;
