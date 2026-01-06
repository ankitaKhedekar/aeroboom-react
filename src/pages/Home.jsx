import React, { useState } from "react";
import { FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { MdBorderColor } from "react-icons/md";

export default Home;


function Home() {
  /* ===== SLIDER ===== */
const images = [
  "/images/Region.png",
  "https://via.placeholder.com/1200x500/FF4500/ffffff?text=Banner+2",
  "https://via.placeholder.com/1200x500/000000/ffffff?text=Banner+3",
];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex(
      currentIndex === 0 ? images.length - 1 : currentIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex(
      currentIndex === images.length - 1 ? 0 : currentIndex + 1
    );
  };

  return (
    <>
      {/* ===== SLIDER SECTION ===== */}
      <div style={sliderContainer}>
        <img src={images[currentIndex]} alt="slider" style={imageStyle} />

        <button style={{ ...arrowStyle, left: "20px" }} onClick={prevSlide}>
          &#10094;
        </button>

        <button style={{ ...arrowStyle, right: "20px" }} onClick={nextSlide}>
          &#10095;
        </button>
      </div>

      {/* ===== ABOUT CARD SECTION ===== */}
      <div style={aboutSection}>
        <div style={aboutCard}>

          {/* LEFT IMAGE */}
          <div style={imageBox}>
            <img
          src="/images/FigureAEROBOOM-1.png"
              alt="Aeroboom"
              style={aboutImage}
            />
          </div>

          {/* RIGHT CONTENT */}
          <div style={contentBox}>
            <h4 style={subtitle}>Welcome To</h4>
            <h2 style={title}>Aeroboom Corporation</h2>

            <p style={text}>
              Aeroboom Corporation is a professional manufacturer & supplier of
              hydraulic tools & equipments for various industrial applications.
            </p>

            <p style={text}>
              We have collaborated with companies worldwide to provide our
              customers with the best quality products and services. We have
              facilities worldwide with Mechanical Engineers, Customer Service
              and Sales executives.
            </p>

            <button style={readMoreBtn}>Read More</button>
          </div>

        </div>
      </div>



{/* ===== PRODUCT INFO SECTION ===== */}
<div style={productSection}>
  <div style={productCard}>

    {/* LEFT CONTENT */}
    <div style={contentBox}>
      <h4 style={subtitle}>Aerial Work Plattform Scaled</h4>
      <h2 style={title}>Aerial Work Platforms</h2>

      <p style={text}>
        Aeroboom Corporation provides high-quality, low cost aerial work platforms
        for customers as their responsibility. Our company continuously improves
        existing products and at the same time produces new products to meet
        different needs of different customers.
      </p>

      <p style={text}>
        The product has the characteristics of novel design, smooth up and down and
        safe operation. Our products are widely used in industrial and mining
        enterprises, railways, highways, airports, ships and electrical power
        industry for high-altitude inspection, installation, maintenance, and
        cargo handling which greatly improves work efficiency.
      </p>

      <button style={readMoreBtn}>Read More</button>
    </div>

    {/* RIGHT IMAGE */}
    <div style={imageBox}>
      <img
         src="/images/Figure Aerial Work Plattform scaled.png"
        alt="Aerial Work Platform"
        style={aboutImage}
      />
    </div>

  </div>
</div>

{/* ===== MATERIAL HANDLING EQUIPMENTS SECTION ===== */}
<div style={materialSection}>
  <div style={materialCard}>

    {/* LEFT IMAGE */}
    <div style={imageBox}>
      <img
        src="/images/Figure Material handling e1669877369819.png"
        alt="Material Handling Equipments"
        style={aboutImage}
      />
    </div>

    {/* RIGHT CONTENT */}
    <div style={contentBox}>
      <h4 style={subtitle}>Material Handling Equipments</h4>
      <h2 style={title}>Material Handling Equipments</h2>

      <p style={text}>
   AEROBOOM is a top-notch professional manufacturer of material handling equipment, include hand pallet truck, electric pallet truck, manual stacker, electric stacker, electric reach truck, electric forklift，diesel /gasoline/FGY forklift，and all kinds of work platform. Aeroboom is widely recognized for its innovation and its consistent ability to improve warehouse operations.
      </p>

      <p style={text}>
      99% of our core components are developed and manufactured by ourselves, including key parts like motors, power steering, drive units, hydraulic units and electronic modules.
      </p>

      <button style={readMoreBtn}>Read More</button>
    </div>

  </div>
</div>


{/* ===== SOLUTIONS SECTION ===== */}
<div style={solutionsSection}>
  <h2 style={{ textAlign: "center", marginBottom: "50px" }}>Solutions</h2>
  
  <div style={solutionsGrid}>
    {/* Solution 1 */}
    <div style={solutionCard}>
      <img
        src="/images/solution1.png"
        // alt="Manual Torque Wrench"
        style={solutionImage}
      /><div style={solutionContent}>

      <h4 style={solutionTitle}>Manual Torque Wrench For Tough Jobs</h4>
      <button style={readMoreBtn}>Read More</button> 
    </div></div>
    {/* Solution 2 */}
    <div style={solutionCard}>
      <img
        src="images/solution2.png"
        // alt="Oil & Gas Tools"
        style={solutionImage}
      />
<div style={solutionContent}>

      <h4 style={solutionTitle}>Sells Majority of Its Tools to Oil & Gas Sector</h4>
      <button style={readMoreBtn}>Read More</button>
    </div>
</div>    
   

    {/* Solution 3 */}
    <div style={solutionCard}>
      <img
        src="images/High tonnage jack.png"
        // alt="High Tonnage Jack"
        style={solutionImage}
      />
        <div style={solutionContent}>

      <h4 style={solutionTitle}>Portable High Tonnage Jacks</h4>
      <button style={readMoreBtn}>Read More</button>
  </div>    
    </div>

    {/* Solution 4 */}
<div style={solutionCard}>
  <img
    src="/images/Torque Tools For Wind Power.png"
    alt="Torque Tools Wind Power"
    style={solutionImage}
  />
  <div style={solutionContent}>
    <h4 style={solutionTitle}>Torque Tools For Wind Power</h4>
    <button style={readMoreBtn}>Read More</button>
  </div>
</div>

  </div>
</div>


{/* ===== INDUSTRIES SECTION ===== */}
<div style={industriesSection}>
  <div style={industriesWrapper}>

    {/* LEFT IMAGE */}
    <div style={industriesImageBox}>
      <img
        src="images/image.png"
        alt="Industries"
        style={industriesImage}
      />
    </div>

    {/* RIGHT CONTENT */}
    <div style={industriesContent}>
      <h2 style={{ marginBottom: "30px" }}>Industries</h2>

      <div style={industriesGrid}>
        <div style={industryItem}>
          <div style={industryHeader}>
  <img
    src="/images/SVG.png"
    alt="Oil & Gas"
    style={industryIcon}
  />
  <h4 style={industryTitle}>Oil & Gas Engineering</h4>
</div>

          <p style={industryText}>
            Aeroboom knows that the oil and gas business is always changing
            because the world’s energy needs are growing.
          </p>
        </div>

        <div style={industryItem}>
        <div style={industryHeader}>
  <img
    src="/images/SVG1.png"
    alt="Oil & Gas"
    style={industryIcon}
  />          
          <h4 style={industryTitle}>Service Kit</h4>
</div>          
          <p style={industryText}>
            Aeroboom Kits are pre-assembled sets of parts for routine maintenance
            and repair.
          </p>
        </div>

        <div style={industryItem}>
                 <div style={industryHeader}>
  <img
    src="/images/SVG3.png"
    alt="Oil & Gas"
    style={industryIcon}
  />   
          <h4 style={industryTitle}>Body Parts</h4>
          </div>
          <p style={industryText}>
            Your equipment needs to be taken care of regularly if you want it
            to work well and last for a long time.
          </p>
          </div>

        <div style={industryItem}>
                         <div style={industryHeader}>
  <img
    src="/images/SVG4.png"
    alt="Oil & Gas"
    style={industryIcon}
  />  
          <h4 style={industryTitle}>Performance Parts</h4>
          </div>
          <p style={industryText}>
            The parts of the power unit are made to keep the temperature,
            airflow, and turbulence as low as possible while still working
            well and reliably.
          </p>
        </div>
      </div>
    </div>

  </div>
</div>


{/* ===== NEW PRODUCTS SECTION ===== */}
<div style={newProductsSection}>
  <h2 style={{ textAlign: "center", marginBottom: "50px" }}>New Products</h2>

  <div style={productsGrid}>

    {/* Product 1 */}
    <div style={productsCard}>
      <img src="images/Container1.png" alt="Backup Wrench" style={productImage} />
      {/* <h5 style={productSubTitle}>Backup Wrench</h5> */}
      <h4 style={productTitle}>Backup Wrench ABW Series</h4>
      <button style={readMoreBtns}>Read More</button>
    </div>

    {/* Product 2 */}
    <div style={productsCard}>
      <img src="images/Container2.png" alt="Low Profile Torque Wrench" style={productImage} />
      {/* <h5 style={productSubTitle}>Low Profile Torque Wrench</h5> */}
      <h4 style={productTitle}>Beetle Series Low Profile Torque Wrench</h4>
      <button style={readMoreBtns}>Read More</button>
    </div>

    {/* Product 3 */}
    <div style={productsCard}>
      <img src="images/Container3.png" alt="Square Drive Torque Wrench" style={productImage} />
      {/* <h5 style={productSubTitle}>Square Drive Torque Wrench</h5> */}
      <h4 style={productTitle}>Beetle Series Square Drive Torque Wrench</h4>
      <button style={readMoreBtns}>Read More</button>
    </div>

    {/* Product 4 */}
    <div style={productsCard}>
      <img src="images/Container4.png" alt="Hydraulic Combi Tools" style={productImage} />
      {/* <h5 style={productSubTitle}>Hydraulic Tools</h5> */}
      <h4 style={productTitle}>Hydraulic Combi Tools KJI-20CB Series</h4>
      <button style={readMoreBtns}>Read More</button>
    </div>

    {/* Product 5 */}
    <div style={productsCard}>
      <img src="images/Container5.png" alt="PLC Lifting System" style={productImage} />
      {/* <h5 style={productSubTitle}>Lifting System</h5> */}
      <h4 style={productTitle}>PLC Synchronous Hydraulic Lifting System – ASLS Series</h4>
      <button style={readMoreBtns}>Read More</button>
    </div>

    {/* Product 6 */}
    <div style={productsCard}>
      <img src="images/Container6.png" alt="Synchronous Lifting System" style={productImage} />
      {/* <h5 style={productSubTitle}>Hydraulic Weighing</h5> */}
      <h4 style={productTitle}>Hydraulic Weighing – Synchronous Lifting System</h4>
      <button style={readMoreBtns}>Read More</button>
    </div>

  </div>
</div>



{/* ===== PRODUCT CATEGORIES SECTION ===== */}
<div style={categorySection}>
  <h2 style={{ textAlign: "center", marginBottom: "50px" }}>
    Product Categories
  </h2>

  <div style={categoryGrid}>

    {/* Category 1 */}
    <div style={categoryCard}>
      <img
        src="images/HYDRAULIC CYLINDERS.png"
        alt="Hydraulic Cylinders"
        style={categoryImage}
      />
      <div style={categoryTitleBar}>
        <h4 style={categoryTitleText}>Hydraulic Cylinders</h4>
      </div>
    </div>

    {/* Category 2 */}
    <div style={categoryCard}>
      <img src="images/HYDRAULIC PUMPS.png" alt="Hydraulic Pumps" style={categoryImage} />
      <div style={categoryTitleBar}>
        <h4 style={categoryTitleText}>Hydraulic Pumps</h4>
      </div>
    </div>

    {/* Category 3 */}
    <div style={categoryCard}>
      <img src="images/BOLTING SOLUTIONS.png" alt="Bolting Solutions" style={categoryImage} />
      <div style={categoryTitleBar}>
        <h4 style={categoryTitleText}>Bolting Solutions</h4>
      </div>
    </div>

    {/* Category 4 */}
    <div style={categoryCard}>
      <img src="images/HYDRAULIC PULLERS.png" alt="Hydraulic Pullers" style={categoryImage} />
      <div style={categoryTitleBar}>
        <h4 style={categoryTitleText}>Hydraulic Pullers</h4>
      </div>
    </div>

  </div>
</div>



{/* ===== LATEST NEWS SECTION ===== */}
<div style={latestNewsSection}>

  <div style={latestNewsCard}>
    <img
      img src="images/Background.png"
      alt="Latest News"
      style={latestNewsImage}
    />

    {/* Overlay */}
    <div style={latestNewsOverlay}>

      <div style={latestNewsContent}>
        {/* <h2 style={latestNewsHeading}>Latest News</h2> */}

        <p style={latestNewsText}>
          {/* AEROBOOM promise to quality is evident in everything we do, from raw
          material receipt to how we support our customers years after they
          purchase our goods. We are registered to ISO9001: 2015 international
          quality standard. ISO 9001: 2015 requires compliance with standards
          for management, administration, product development, manufacturing
          and continual improvement. Our registration verifies that AEROBOOM
          has adopted and maintains documentation for processes ranging from
          factory to customers, inspection, handling, and training. ISO 9001
          also requires periodic internal and external audits to ensure all
          aspects of work affecting quality control are monitored. */}
        </p>
      </div>

    </div>
  </div>
</div>



{/* ===== LOGO SECTION ===== */}
<div style={logoSection}>
  <div style={logoWrapper}>
    <img src="images/AEROBOOM LOGO.png" alt="AEROBOOM LOGO" style={logoStyle} />
    <img src="images/AERO PUMP.png " alt="AERO PUMP" style={logoStyle} />
    <img src="images/AERO TORQUE.png" alt="AERO TORQUE" style={logoStyle} />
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




/* ===== STYLES ===== */

const sliderContainer = {
  position: "relative",
  width: "100%",
  height: "500px",
  overflow: "hidden",
};

const imageStyle = {
  width: "100%",
  height: "100%",
  // objectFit: "cover",
};

const arrowStyle = {
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  background: "rgba(0,0,0,0.5)",
  color: "#fff",
  border: "none",
  fontSize: "30px",
  padding: "10px 15px",
  cursor: "pointer",
  borderRadius: "50%",
};

/* ABOUT SECTION */

const aboutSection = {
  padding: "80px 60px",
  background: "#f9f9f9",
};

const aboutCard = {
  display: "flex",
  gap: "40px",
  alignItems: "center",
  background: "#fff",
  padding: "40px",
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
};

const imageBox = {
  flex: 1,
};

const aboutImage = {
  width: "100%",
  borderRadius: "10px",
};

const contentBox = {
  flex: 1,
};

const subtitle = {
  color: "#FF9800",
  marginBottom: "8px",
};

const title = {
  fontSize: "32px",
  marginBottom: "20px",
};

const text = {
  fontSize: "16px",
  lineHeight: "1.7",
  marginBottom: "15px",
  color: "#444",
};

const readMoreBtns = {
  marginTop: "10px",
  padding: "12px 25px",
  background: "#FFD700",
  border: "none",
  fontWeight: "600",
  cursor: "pointer",
  borderRadius: "5px",
};
const productSection = {
  padding: "80px 60px",
  background: "#ffffff",
};

const productCard = {
  display: "flex",
  gap: "40px",
  alignItems: "center",
  background: "#f9f9f9",
  padding: "40px",
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
};
const materialSection = {
  padding: "80px 60px",
  background: "#f7f7f7",
};

const materialCard = {
  display: "flex",
  gap: "40px",
  alignItems: "center",
  background: "#ffffff",
  padding: "40px",
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
};

const solutionsSection = {
  padding: "80px 60px",
  background: "#f9f9f9",
};

const solutionsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "30px",
};

const solutionCard = {
  backgroundColor: "#111111ff",
  padding: "0px",
  margin: "0px",
  overflow: "hidden",
  borderRadius: "0px",
  border: "1px solid #000",   // 🔥 black border
};



const solutionImage = {
  width: "100%",
  height: "250px",
  objectFit: "cover",
  display: "block",      // 🔥 removes inline gap
};



const solutionTitle = {
  fontSize: "18px",
  fontWeight: "600",
  marginBottom: "10px",
  color:"#ffff"
};

const solutionContent = {
  padding: "15px",
  textAlign: "center",
};

const industriesSection = {
  padding: "80px 60px",
  background: "#f9f9f9",
};

const industriesWrapper = {
  display: "flex",
  gap: "50px",
  alignItems: "center",
};

const industriesImageBox = {
  flex: 1,
};

const industriesImage = {
  width: "100%",
  borderRadius: "12px",
  objectFit: "cover",
};

const industriesContent = {
  flex: 1,
};

const industriesGrid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "25px",
};

const industryItem = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
};

const industryHeader = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
};

const industryIcon = {
  width: "32px",
  height: "32px",
  objectFit: "contain",
};

const industryTitle = {
  fontSize: "18px",
  fontWeight: "600",
  margin: "0",
};


const industryText = {
  fontSize: "14px",
  lineHeight: "1.6",
  color: "#555",
};

const newProductsSection = {
  padding: "80px 60px",
  backgroundColor: "#f7f7f7",
};

const productsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)", // ✅ 3 columns
  gap: "30px",
};

const productsCard = {
  backgroundColor: "#fff",
  padding: "20px",
  textAlign: "center",
  borderRadius: "8px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  transition: "transform 0.3s ease",
};

const productImage = {
  width: "80%",
  height: "250px",
  objectFit: "cover",
  marginBottom: "15px",
};

const productSubTitle = {
  fontSize: "14px",
  color: "#777",
  marginBottom: "8px",
};

const productTitle = {
  fontSize: "18px",
  fontWeight: "600",
  marginBottom: "15px",
};

const readMoreBtn = {
  padding: "10px 20px",
  backgroundColor: "#000",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  borderRadius: "0px",
};



const categorySection = {
  padding: "80px 60px",
  backgroundColor: "#ffffff",
};

const categoryGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)", // 4 columns
  gap: "30px",
};

const categoryCard = {
  borderRadius: "2px",
  overflow: "hidden", // 🔥 very important
  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
};

const categoryImage = {
  width: "100%",
  height: "300px",
  objectFit: "cover",
  display: "block", // removes image gap
};

const categoryTitleBar = {
  backgroundColor: "#f6c400",
  width: "100%",
  padding: "14px 0",
  textAlign: "center",
};

const categoryTitleText = {
  margin: 0, // 🔥 no gap
  color: "#000",
  fontSize: "16px",
  fontWeight: "600",
};


const latestNewsSection = {
  paddingTop: "80px",
  paddingBottom: "0px",
  paddingLeft: "0px",   // 🔥 remove side gaps
  paddingRight: "0px",  // 🔥 remove side gaps
};

const latestNewsCard = {
  position: "relative",
  maxWidth: "2500px",
  margin: "0 auto",
  borderTopLeftRadius: "0px",
  borderTopRightRadius: "0px",
  borderBottomLeftRadius: "0",   // 🔥 flat bottom
  borderBottomRightRadius: "0",
  overflow: "hidden",
  boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
};

const latestNewsImage = {
  width: "100%",
  height: "350px",      // reduced height
  objectFit: "cover",
  display: "block",
};

const latestNewsOverlay = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.55)", // slightly lighter overlay
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "20px",
};

const latestNewsContent = {
  textAlign: "center",
  maxWidth: "900px",
};

const latestNewsHeading = {
  color: "#FFD700",
  fontSize: "32px",
  marginBottom: "20px",
  fontWeight: "600",
};

const latestNewsText = {
  color: "#fff",
  fontSize: "15px",
  lineHeight: "1.6",
};  

/* ===== LOGO SECTION STYLES ===== */
const logoSection = {
  backgroundColor: "#FFD700",
  height: "70px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginTop: "0px",   // 🔥 no gap
};





const logoWrapper = {
  display: "flex",
  alignItems: "center",      // centers logos vertically
  gap: "60px",
};

const logoStyle = {
  height: "45px",            // slightly smaller than section
  width: "auto",
  objectFit: "contain",
  display: "block",          // ✅ removes bottom gap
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





