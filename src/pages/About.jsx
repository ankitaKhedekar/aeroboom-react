import React from "react";
import { FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
function About() {
  return (
    <>
      {/* ===== TOP ABOUT BANNER ===== */}
      <div style={aboutSection}>
        <div style={aboutCard}>
          <img
            src="images/AboutBackground.png"
            alt="About Us"
            style={aboutBannerImage}
          />

          <div style={aboutOverlay}>
            {/* <h2 style={aboutHeading}>About Us</h2> */}
          </div>
        </div>
      </div>

      {/* ===== ABOUT CONTENT SECTION ===== */}
      <div style={contentSection}>
        <div style={contentCard}>

          {/* LEFT IMAGE */}
          <div style={imageBox}>
            <img
              src="images/1 3 scaled.png"
              alt="Aeroboom Corporation"
              style={sideImage}
            />
          </div>

          {/* RIGHT CONTENT */}
          <div style={contentBox}>
            <h2 style={title}>Aeroboom Corporation</h2>

            <p style={text}>
            Aeroboom Corporation is a professional manufacturer & supplier of hydraulic tools & equipments for various industrial applications.
We have collaborated with companies worldwide to provide our customers with the best quality products and services.
            </p>

            <p style={text}>
              We have facilities worldwide with Mechanical Engineers, Customer Service and Sales executives. Our Hydraulic Equipments are manufactured to ISO 9001: 2008, ANSI B30.1, OHSAS 18001: 2008 standards, a through international quality assurance program which involves consistent observation of administration, management, manufacturing and production control. This makes us reliable & dependable with our high quality products that you can count on every time. Aeroboom Hydraulic Cylinders meet or exceed ASME & ANSI B30.1 standards.
            </p>

       

            <button style={readMoreBtn}>Read More</button>
          </div>

        </div>
      </div>


      {/* ===== MISSION & VISION SECTION ===== */}
<div style={mvSection}>
  <div style={mvWrapper}>

{/* OUR MISSION */}
<div style={mvCard}>
  <h2 style={mvTitle}>Our Mission</h2>

  <div style={mvParaRow}>
    <span style={dot}>•</span>
    <p style={mvText}>
      To focus on our customer’s needs by providing excellent hydraulic
      solutions and services in order to consistently provide maximum value.
    </p>
  </div>

  <div style={mvParaRow}>
    <span style={dot}>•</span>
    <p style={mvText}>
      High quality, excellent service, low operation cost and giving top
      priority to meeting customer requirements to enhance their
      competitiveness and profitability.
    </p>
  </div>

  <div style={mvParaRow}>
    <span style={dot}>•</span>
    <p style={mvText}>
      Developing with our industry partners to jointly create favorable
      partnerships and share in the benefits of the value chain.
    </p>
  </div>
</div>



    {/* OUR VISION */}
    <div style={mvCard}>
      <h2 style={mvTitle}>Our Vision</h2>

      <p style={mvText}>
        To enlarge our product portfolio and supply capacities in each of our
        businesses leveraging our domain knowledge, expertise and resources.
      </p>

      <p style={mvText}>
        By fostering global partnerships and alliances to become a leading
        global player with dominant market share.
      </p>
    </div>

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

export default About;



/* ===== TOP BANNER ===== */
const aboutSection = {
  margin: 0,
  padding: 0,
};

const aboutCard = {
  position: "relative",
  width: "100%",
  height:"350px"
};

const aboutBannerImage = {
  width: "100%",
  height: "350px",
  objectFit: "cover",
};

const aboutOverlay = {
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

const aboutHeading = {
  color: "#FFD700",
  fontSize: "36px",
  fontWeight: "700",
  textTransform: "uppercase",
};

/* ===== CONTENT SECTION ===== */
const contentSection = {
  padding: "80px 60px",
  backgroundColor: "#fff",
};

const contentCard = {
  display: "flex",
  gap: "50px",
  maxWidth: "1200px",
  margin: "0 auto",
  alignItems: "center",
};

const imageBox = {
  flex: "1",
};

const sideImage = {
  width: "100%",
  borderRadius: "6px",
};

const contentBox = {
  flex: "1",
};

const subtitle = {
  color: "#888",
  fontSize: "16px",
  marginBottom: "5px",
};

const title = {
  color: "#000",
  fontSize: "32px",
  marginBottom: "20px",
};

const text = {
  fontSize: "15px",
  lineHeight: "1.8",
  marginBottom: "15px",
  color: "#444",
};

const readMoreBtn = {
  marginTop: "15px",
  padding: "12px 30px",
  backgroundColor: "#FFD700",
  border: "none",
  cursor: "pointer",
  fontWeight: "600",
};


/* ===== MISSION & VISION STYLES ===== */
const mvSection = {
  padding: "80px 60px",
  backgroundColor: "#f8f8f8",
};

const mvWrapper = {
  display: "flex",
  gap: "40px",
  maxWidth: "1200px",
  margin: "0 auto",
};

const mvCard = {
  flex: "1",
  backgroundColor: "#ffffff",
  padding: "40px",
  borderLeft: "6px solid #FFD700",
  boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
};

const mvTitle = {
  fontSize: "28px",
  fontWeight: "700",
  marginBottom: "20px",
  color: "#000",
};

// const mvText = {
//   fontSize: "15px",
//   lineHeight: "1.8",
//   color: "#444",
//   marginBottom: "15px",
// };
const mvParaRow = {
  display: "flex",
  alignItems: "flex-start", // aligns dot with first text line
  gap: "12px",
  marginBottom: "14px",
};

const dot = {
  color: "#FFD700",
  fontSize: "22px",
  lineHeight: "1.2",
  marginTop: "4px", // fine-tunes vertical position
  flexShrink: 0,
};

const mvText = {
  margin: 0,
  fontSize: "15px",
  lineHeight: "1.8",
  color: "#444",
};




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






