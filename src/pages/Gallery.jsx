import React from "react";
import { FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
function Gallery() {
  return (
    <>
      {/* ===== TOP GALLERY BANNER ===== */}
      <div style={gallerySection}>
        <div style={galleryCard}>
          <img
            src="images/galleryBackground.png"
            alt="Gallery"
            style={galleryBannerImage}
          />

          <div style={galleryOverlay}>
            {/* <h2 style={galleryHeading}>Gallery</h2> */}
          </div>
        </div>
      </div>



{/* ===== GALLERY GRID 4x4 ===== */}
{/* ===== GALLERY GRID 21 IMAGES ===== */}


<div style={galleryGridSection}>
  <div style={galleryGrid}>
    {galleryImages.map((imgSrc, index) => (
      <div key={index} style={galleryItem}>
        <img
          src={imgSrc}
          alt={`Gallery ${index + 1}`}
          style={galleryImage}
        />
      </div>
    ))}
  </div>
</div>



{/* ===== FOOTER ===== */}
<footer style={footerSection}>
  <div style={footerContainer}>

    {/* ABOUT COMPANY */}
    <div style={footerColumn}>
      <h4 style={footerHeading}>ABOUT COMPANY</h4>
      <p style={footerText}>
        Aeroboom Corporation is a professional manufacturer & supplier of
        hydraulic tools & equipments for various industrial applications.
      </p>
      <p style={socialIcons}>
  <img
  src="/images/twiteer.png"
  alt="twiteer"
  style={footerIcon}
/>  

  <img
  src="/images/linkld.png"
  alt="linkld"
  style={footerIcon}
/>  

<img
  src="/images/instagram.png"
  alt="instagram"
  style={footerIcon}
/>  
</p>

    </div>

    {/* INFORMATION */}
    <div style={footerColumn}>
      <h4 style={footerHeading}>INFORMATION</h4>
      <ul style={footerLists}>
<li style={footerListItem}>
  <img
    src="/images/SVG5.png"
    alt="check"
    // style={checkIcon}
  />
  Home
</li>

<li style={footerListItem}>
  <img
    src="/images/SVG5.png"
    alt="check"
    // style={checkIcon}
  />
  About Us
</li>


 <li style={footerListItem}>
  <img
    src="/images/SVG5.png"
    alt="check"
    // style={checkIcon}
  />
  Products
</li>
  <li style={footerListItem}>
  <img
    src="/images/SVG5.png"
    alt="check"
    // style={checkIcon}
  />
  New Products
</li>
<li style={footerListItem}>
  <img
    src="/images/SVG5.png"
    alt="check"
    // style={checkIcon}
  />
  Contact Us
</li>
</ul>

    </div>

    {/* CONTACT US */}
{/* CONTACT US */}
<div style={footerColumnWide}>
  <h4 style={footerHeading}>CONTACT US</h4>

  {/* INDIA + UK SIDE BY SIDE */}
  <div style={contactGrid}>

    {/* INDIA */}
    <div>
      <h5 style={contactCountry}>India</h5>

     <p style={footerTexts}>
  <img
  src="/images/phoneicon.png"
  alt="Phone"
  style={footerIcon}
/>

  +91-22-4010 4288
</p>

<p style={footerTexts}>
<img
  src="/images/email.png"
  alt="Phone"
  style={footerIcon}
/>  info@aeroboom.com
</p>

   <p style={footerTexts}>
<img
  src="/images/location.png"
  alt="Phone"
  style={footerIcon}
/>
  Laxmi Industrial Estate, Suite No: 617, 6th Floor,<br />
  Laxmi Plaza, New Link Road,<br />
  Andheri (W), Mumbai – 400053, India<br />
  Tel: (+91) 22 4010 4288
</p>
    </div>

    {/* UNITED KINGDOM */}
    <div>
      <h5 style={contactCountry}>United Kingdom</h5>

      <p style={footerTexts}>
<img
  src="/images/location.png"
  alt="Phone"
  style={footerIcon}
/>        Aeroboom Corporation<br />
        124 City Road, London, EC1V 2NX<br />
        Tel: (+44) 0203 195 3952
      </p>
      


    <h5 style={contactCountry}>Germany</h5>

          <p style={footerTexts}>
<img
  src="/images/location.png"
  alt="Phone"
  style={footerIcon}
/>      Aeroboom Corporation<br />
      Brookdeich, 44A, D-21029 Hamburg<br />
      Tel: (+49) 0 40 7 30 929-6<br />
      Fax: (+49) 0 40 7 30 929-75
    </p>
    </div>

  </div>

  {/* GERMANY FULL WIDTH */}
  {/* <div style={{ marginTop: "20px" }}>
    <h5 style={contactCountry}>Germany</h5>

    <p style={footerText}>
      Aeroboom Corporation<br />
      Brookdeich, 44A, D-21029 Hamburg<br />
      Tel: (+49) 0 40 7 30 929-6<br />
      Fax: (+49) 0 40 7 30 929-75
    </p>
  </div> */}

</div>


  </div>

  {/* COPYRIGHT */}
  <div style={footerBottom}>
    © {new Date().getFullYear()} Aeroboom Corporation. All Rights Reserved.
  </div>
</footer>

      
          </>
  );
}

export default Gallery;



/* ===== TOP BANNER ===== */
const gallerySection = {
  margin: 0,
  padding: 0,
};

const galleryCard = {
  position: "relative",
  width: "100%",
  height:"350px"
};

const galleryBannerImage = {
  width: "100%",
  height: "350px",
  objectFit: "cover",
};

const galleryOverlay = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.55)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const galleryHeading = {
  color: "#FFD700",
  fontSize: "36px",
  fontWeight: "700",
  textTransform: "uppercase",
};


const galleryGridSection = {
  padding: "40px",
  backgroundColor: "#f7f7f7",
};

const galleryGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)", // 4 columns
  gap: "20px", // space between images
};

const galleryItem = {
  overflow: "hidden",
  borderRadius: "8px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
};

const galleryImage = {
  width: "100%",
  height: "280px",
  // objectFit: "cover",
  // display: "block",
  // transition: "transform 0.3s ease",
};
const galleryImages = [
  "images/item.png",
  "images/item2.png",
  "images/item3.png",
  "images/item4.png",
  "images/item5.png",
  "images/item6.png",
  "images/item7.png",
  "images/item8.png",
  "images/item9.png",
  "images/item10.png",
  "images/item11.png",
  "images/item12.png",
  "images/item13.png",
  "images/item14.png",
  "images/item15.png",
  "images/item16.png",
  "images/item17.png",
  "images/item18.png",
  "images/item19.png",
  "images/item20.png",
  "images/item21.png",
];


// Optional: add hover effect
// galleryItem[':hover img'] = { transform: "scale(1.05)" };




const footerSection = {
  backgroundColor: "#000",
  color: "#fff",
  paddingTop: "60px",
};

const footerContainer = {
  maxWidth: "1200px",
  margin: "0 auto",
  display: "grid",
  gridTemplateColumns: "1fr 1fr 2fr",
  gap: "40px",
  padding: "0 20px",
};

const footerColumn = {};

const footerColumnWide = {};

const footerHeading = {
  color: "#FFD700",
  fontSize: "16px",
  marginBottom: "15px",
  fontWeight: "600",
};

const footerText = {
  fontSize: "14px",
  lineHeight: "1.7",
  color: "#ccc",
  marginBottom: "10px",
};

const footerList = {
  listStyle: "none",
  padding: 0,
  margin: 0,
};

const footerBottom = {
  borderTop: "1px solid #333",
  marginTop: "40px",
  padding: "15px 0",
  textAlign: "center",
  fontSize: "13px",
  color: "#aaa",
};

const contactGrid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "40px",
};

const contactCountry = {
  color: "#FFD700",
  fontSize: "15px",
  fontWeight: "600",
  marginBottom: "8px",
};


const socialIcons = {
  display: "flex",
  gap: "18px",
  marginTop: "12px",
};


const footerTexts = {
  color: "#ccc",
  fontSize: "14px",
  lineHeight: "1.8",
  marginBottom: "12px",
  display: "flex",
  alignItems: "flex-start",
  gap: "10px",
};

const footerIcon = {
  color: "#FFD700",
  marginTop: "4px", // aligns icon with text
  fontSize: "16px",
};

const footerLists = {
  listStyle: "none",
  padding: 0,
};

const footerListItem = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  color: "#ccc",
  fontSize: "14px",
  marginBottom: "12px",
};



const listIcon = {
  color: "#FFD700", // Aeroboom yellow
  fontSize: "14px",
};

const checkCircle = {
  width: "16px",
  height: "16px",
  borderRadius: "50%",
  backgroundColor: "#FFD700",
  color: "#000",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "12px",
  fontWeight: "bold",
};







