import { useEffect, useRef } from "react";

function Curations() {
  const floatRefs = useRef([]);

  const items = [
    { img: "/coffee1.jpg", title: "Bestseller" },
    { img: "/coffee2.png", title: "Drinks" },
    { img: "/coffee3.png", title: "Food" },
    { img: "/coffee4.png", title: "Merchandise" },
    { img: "/coffee5.png", title: "Coffee At Home" },
    { img: "/coffee6.pmg.webp", title: "Ready to Eat" },
  ];

  useEffect(() => {
    const floatItems = floatRefs.current.map((el) => ({
      el,
      offset: Math.random() * 100,
      speed: 0.002 + Math.random() * 0.002,
    }));

    function animateFloat(time) {
      floatItems.forEach((item) => {
        if (!item.el) return;
        const y = Math.sin(time * item.speed + item.offset) * 6;
        item.el.style.transform = `translateY(${y}px)`;
      });

      requestAnimationFrame(animateFloat);
    }

    requestAnimationFrame(animateFloat);

    // Mouse Parallax
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 8;
      const y = (e.clientY / window.innerHeight - 0.5) * 8;

      floatRefs.current.forEach((img) => {
        if (!img) return;
        img.style.transform += ` translate(${x}px, ${y}px)`;
      });
    };

    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section className="curations">
      <h2>Handcrafted Curations</h2>

      <div className="curation-container">
        {items.map((item, index) => (
          <div className="curation-item" key={index}>
            <img
              ref={(el) => (floatRefs.current[index] = el)}
              src={item.img}
              alt={item.title}
              className="float-img"
            />
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Curations;