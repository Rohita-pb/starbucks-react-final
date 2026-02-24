import { useEffect, useState } from "react";

function Hero() {


  const text = "Fresh Coffee. Fresh Day.";
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText((prev) => prev + text.charAt(index));
      index++;
      if (index === text.length) clearInterval(interval);
    }, 90);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <div className="hero-text">
        <h2 id="typing-text">{displayText}</h2>
        <p>Experience handcrafted beverages made with love.</p>
        <button>Order Now</button>
      </div>
    </section>
  );

  
}

export default Hero;