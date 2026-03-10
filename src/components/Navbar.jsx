// ===================================
// NAVBAR COMPONENT
// Renders the logo, desktop navigation links, and mobile hamburger icon
// ===================================

const Navbar = ({ toggleMenu }) => {
  return (
    <nav className="navbar">
      <div className="navbar__hamburger" onClick={toggleMenu}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M3 4H21V6H3V4ZM3 11H21V13H3V11ZM3 18H21V20H3V18Z"></path>
        </svg>
      </div>
      <div className="navbar__logo">room</div>
      <ul className="navbar__links">
        <li><a href="#home">home</a></li>
        <li><a href="#shop">shop</a></li>
        <li><a href="#about">about</a></li>
        <li><a href="#contact">contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
