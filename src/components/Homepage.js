import React from 'react';
import { useNavigate } from 'react-router-dom';

function Homepage() {
  const navigate = useNavigate();
  const specials = [
    { id: 1, title: "Greek Salad", price: "$12.99", desc: "Our famous crispy lettuce, peppers, olives, and authentic feta cheese." },
    { id: 2, title: "Bruschetta", price: "$5.99", desc: "Grilled bread rubbed with garlic and seasoned with salt and olive oil." },
    { id: 3, title: "Lemon Dessert", price: "$5.00", desc: "Straight from grandma's recipe book, all ingredients sourced locally." }
  ];

  return (
    <div className="wireframe-homepage">
      <header className="hero-block">
        <div className="hero-content">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>We are a family-owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
          <button onClick={() => navigate('/reserve')} className="reserve-cta" aria-label="Reserve a table online">
            Reserve a Table
          </button>
        </div>
      </header>
      
      <section className="highlights-block">
        <div className="section-header">
          <h3>This Week's Specials!</h3>
          <button className="order-cta">Online Menu</button>
        </div>
        <div className="specials-container">
          {specials.map(item => (
            <article key={item.id} className="dish-card">
              <div className="image-placeholder">[ Dish Media Asset ]</div>
              <div className="card-meta">
                <h4>{item.title}</h4>
                <span className="price-tag">{item.price}</span>
              </div>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Homepage;
