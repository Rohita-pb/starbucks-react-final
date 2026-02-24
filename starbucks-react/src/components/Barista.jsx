import { useState } from "react";

function Barista() {


  const [added, setAdded] = useState(false);

  const handleClick = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <section className="barista">
      <div className="barista-card">
        <img src="/drink.png" />
        <div className="card-info">
          <h3>Chocolate Cold Coffee</h3>
          <p className="details">TALL (354 ml) · 320 kcal</p>
          <div className="card-bottom">
            <p className="price">₹ 299.00</p>
            <button onClick={handleClick}>
              {added ? "Added ✓" : "Add Item"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );

  
}

export default Barista;