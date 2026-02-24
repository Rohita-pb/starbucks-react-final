import { useState } from "react";

function Navbar() {


  const [active, setActive] = useState("Home");

  const items = ["Home", "Gift", "Order", "Pay", "Store", "Corporate Gifting"];

  return (
    <header>
      <nav className="navbar">
        <img src="/Starbucks logo.png" className="logo" />

        <ul className="nav-links">
          {items.map((item) => (
            <li
              key={item}
              className={active === item ? "active" : ""}
              onClick={() => setActive(item)}
            >
              {item}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );

  
}

export default Navbar;