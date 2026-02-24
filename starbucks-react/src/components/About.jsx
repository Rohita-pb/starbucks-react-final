import { useEffect, useState } from "react";

function About() {


  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 400);
  }, []);

  return (
    <section className={`about intro ${show ? "show" : ""}`}>
      <div className="intro-content">
        <h2>Learn more about the world of coffee!</h2>
        <h4>Art & Science of Coffee Brewing</h4>
        <p>
          We serve premium quality coffee made from the finest beans,
          bringing warmth and comfort to every cup.
        </p>
      </div>
    </section>
  );

  
}

export default About;