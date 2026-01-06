import React from "react";

function TopNavbar() {
  return (
    <div style={{ background: "#222", color: "#fff", padding: "8px 40px", fontSize: "14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>

        {/* Left: Contact */}
        <div>
          📧 info@aeroboom.com &nbsp;&nbsp; 📞 (+44) 0203 195 3952  &nbsp;&nbsp; 📞 (+91) 0 22 4010 4288
 &nbsp;&nbsp; 📞 (+49) 0 40 7 30 929-6
        </div>

        {/* Right: Social */}
        <div>
          <a href="#" style={{ color: "#fff", marginRight: "15px" }}>Twitter</a>
          <a href="#" style={{ color: "#fff", marginRight: "15px" }}>Instagram</a>
          <a href="#" style={{ color: "#fff" }}>LinkedIn</a>
        </div>

      </div>
    </div>
  );
}

export default TopNavbar;
