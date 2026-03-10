// ===================================
// MOBILE MENU COMPONENT
// Handles the responsive overlay menu toggling
// ===================================

const MobileMenu = ({ isOpen, toggleMenu }) => {
  return (
    <div className={`mobile-menu ${isOpen ? 'is-open' : ''}`}>
      <div className="mobile-menu__nav">
        <button className="mobile-menu__close" onClick={toggleMenu} aria-label="Close Mobile Menu">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20">
            <path fillRule="evenodd" d="M17.778.808l1.414 1.414L11.414 10l7.778 7.778-1.414 1.414L10 11.414l-7.778 7.778-1.414-1.414L8.586 10 .808 2.222 2.222.808 10 8.586 17.778.808z" />
          </svg>
        </button>
        <ul className="mobile-menu__links">
          <li><a href="#home" onClick={toggleMenu}>home</a></li>
          <li><a href="#shop" onClick={toggleMenu}>shop</a></li>
          <li><a href="#about" onClick={toggleMenu}>about</a></li>
          <li><a href="#contact" onClick={toggleMenu}>contact</a></li>
        </ul>
      </div>
    </div>
  );
};

export default MobileMenu;
