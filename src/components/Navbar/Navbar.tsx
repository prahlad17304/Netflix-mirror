import React, { useEffect, useState } from 'react';
import './Navbar.css';
import { Search, Bell, User } from 'lucide-react';

const Navbar: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`nav ${show && 'nav__black'}`}>
      <div className="nav__left">
        <img
          className="nav__logo"
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix Logo"
        />
        <div className="nav__links">
          <span>Home</span>
          <span>TV Shows</span>
          <span>Movies</span>
          <span>New & Popular</span>
          <span>My List</span>
        </div>
      </div>
      <div className="nav__right">
        <Search className="nav__icon" />
        <Bell className="nav__icon" />
        <User className="nav__avatar" />
      </div>
    </div>
  );
};

export default Navbar;
