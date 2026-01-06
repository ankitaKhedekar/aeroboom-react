import React, { useState } from "react";
import { Link } from "react-router-dom";

function MainNavbar() {
  const [showAbout, setShowAbout] = useState(false);
  const [showProducts, setShowProducts] = useState(false);
  const [showContact, setShowContact] = useState(false);

  return (
    <nav style={navStyle}>
      <div style={{ display: "flex", alignItems: "center" }}>

        {/* Logo */}
        <div style={{ flex: 1 }}>
          <h2 style={{ margin: 0 }}>AEROBOOM</h2>
        </div>

        {/* Menu */}
        <div style={{ flex: 2, textAlign: "center" }}>

          <Link to="/" style={linkStyle}>Home</Link>

          {/* ABOUT US */}
          <div
            style={dropdownWrapper}
            onMouseEnter={() => setShowAbout(true)}
            onMouseLeave={() => setShowAbout(false)}
          >
            <Link to="/about-us" style={linkStyle}>
              About Us ▼
            </Link>

            {showAbout && (
              <div style={dropdownMenu}>
                <Link to="/about/company" style={dropdownItem}>Company</Link>
                <Link to="/about/team" style={dropdownItem}>Our Team</Link>
                <Link to="/about/mission" style={dropdownItem}>Mission & Vision</Link>
              </div>
            )}
          </div>

          {/* PRODUCTS */}
          <div
            style={dropdownWrapper}
            onMouseEnter={() => setShowProducts(true)}
            onMouseLeave={() => setShowProducts(false)}
          >
            <Link to="/products" style={linkStyle}>
              Products ▼
            </Link>

            {showProducts && (
              <div style={dropdownMenu}>
                <Link to="/products/fireworks" style={dropdownItem}>Fireworks</Link>
                <Link to="/products/sparklers" style={dropdownItem}>Sparklers</Link>
                <Link to="/products/kits" style={dropdownItem}>Combo Kits</Link>
              </div>
            )}
          </div>

          <Link to="/services" style={linkStyle}>Services</Link>
          <Link to="/gallery" style={linkStyle}>Gallery</Link>

          {/* CONTACT */}
          <div
            style={dropdownWrapper}
            onMouseEnter={() => setShowContact(true)}
            onMouseLeave={() => setShowContact(false)}
          >
            <Link to="/contact-us" style={linkStyle}>
              Contact Us ▼
            </Link>

            {showContact && (
              <div style={dropdownMenu}>
                <Link to="/contact/address" style={dropdownItem}>Address</Link>
                <Link to="/contact/support" style={dropdownItem}>Support</Link>
                <Link to="/contact/careers" style={dropdownItem}>Careers</Link>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}

/* ===== STYLES ===== */

const navStyle = {
  background: "#FFD700",
  padding: "15px 40px",
  borderBottom: "1px solid #ddd"
};

const linkStyle = {
  margin: "0 15px",
  color: "#000",
  textDecoration: "none",
  fontWeight: "500"
};

const dropdownWrapper = {
  display: "inline-block",
  position: "relative"
};

const dropdownMenu = {
  position: "absolute",
  top: "35px",
  left: "0",
  background: "#fff",
  boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
  borderRadius: "5px",
  minWidth: "180px",
  zIndex: 1000
};

const dropdownItem = {
  display: "block",
  padding: "10px 15px",
  color: "#000",
  textDecoration: "none",
  borderBottom: "1px solid #eee"
};

export default MainNavbar;
