import React from 'react'
import logo from "../../img/logo512.png";
import SearchBar from './NavbarComponents/TopRightNavbar/SearchBar';
import TopMiddleNavbar from './NavbarComponents/TopMiddleNavbar/MiddleNavbar';
import Profile from './NavbarComponents/TopLeftNavbar/Profile';
import Message from './NavbarComponents/TopLeftNavbar/Message';
import Notification from './NavbarComponents/TopLeftNavbar/Notification';

const Navbar = () => {

  return (
    <div className="container-fluid shadow-sm rounded">
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <img className="navbar-brand brand-logo-style" src={logo} alt='Together' />
        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav">
            <li className="nav-item me-3">
              <Profile />
            </li>
            <li className="nav-item active me-3">
              <Message />
            </li>
            <li className="nav-item me-3">
              <Notification />
            </li>
          </ul>
          <TopMiddleNavbar
            linkOne={"Hzbrl"}
            linkTwo={"Reels"}
            linkThree={"Market"}
            linkFour={"Work"}
            classNameAttrLink={"nav-link"}
            classNameAttrDiv={"col-3 d-flex justify-content-center"}
          />
          <SearchBar 
            textSearch={"Search here..."}
            textButton={"Search"}
          />
        </div>
      </nav>
    </div>
  )
}

export default Navbar
