import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next'; // Import useTranslation

const Navbar = () => {
  const { t, i18n } = useTranslation(); // Get t and i18n

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const styles = {
    nav_container: {
      display: "flex",
      justifyContent: "space-around",
      alignItems: "center",
      height: "60px",
      backgroundColor: "green",
      color: "#fff",
      borderRadius: "8px",
    },
    logo: {
      fontSize: "24px",
      fontWeight: "bold",
      color: "#fff",
    },
    input: {
      padding: "8px",
      borderRadius: "4px",
      border: "none",
      outline: "none",
    },
    link: {
      textDecoration: "none",
      margin: "0 10px",
      fontFamily: "sans-serif",
      padding: "6px 10px",
      borderRadius: "4px",
      transition: "background-color 0.3s ease, color 0.3s ease",
      color: "white", // default link color
    },
    languageSelect: { // Added style for language select
      padding: "5px",
      borderRadius: "4px",
      border: "none",
      backgroundColor: "#fff",
      color: "green",
      cursor: "pointer",
      marginLeft: "20px",
    }
  };

  return (
    <>
      <style>
        {`
          .naviteam:hover {
            background-color: yellow;
            color: black !important;
          }
        `}
      </style>

      <nav style={styles.nav_container}>
        <div style={styles.logo}>MyLogo</div>

        <div>
          <Link to="/" style={styles.link} className="naviteam"><span className="material-icons" style={{ verticalAlign: 'middle', marginRight: '5px', marginBottom: '4.5px' }}>home</span>{t('home')}</Link>
          <Link to="/about" style={styles.link} className="naviteam"><span className="material-icons" style={{ verticalAlign: 'middle', marginRight: '5px' }}>info</span>{t('about')}</Link>
          <Link to="/contact" style={styles.link} className="naviteam"><span className="material-icons" style={{ verticalAlign: 'middle', marginRight: '5px' }}>contacts</span>{t('contact_us')}</Link>
          <Link to="/login" style={styles.link} className="naviteam"><span className="material-icons" style={{ verticalAlign: 'middle', marginRight: '5px' }}>login</span>{t('login')}</Link>
          <Link to="/schemes" style={styles.link} className="naviteam"><span className="material-icons" style={{ verticalAlign: 'middle', marginRight: '5px' }}>account_balance</span>{t('schemes')}</Link>
          <Link to="/disease-identifier" style={styles.link} className="naviteam"><span className="material-icons" style={{ verticalAlign: 'middle', marginRight: '5px' }}>local_florist</span>Disease Identifier</Link>

          <select style={styles.languageSelect} onChange={(e) => changeLanguage(e.target.value)} value={i18n.language}>
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="te">తెలుగు</option>
          </select>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
