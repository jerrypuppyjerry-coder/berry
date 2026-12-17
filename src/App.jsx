import React from "react";
import "./App.css";

function App() {
  const foods = [
    {
      name: "Delicious Breakfast",
      image:
        "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=500",
      description: "Fresh and tasty breakfast made with love."
    },
    {
      name: "Special Pasta",
      image:
        "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500",
      description: "Enjoy our delicious special pasta."
    },
    {
      name: "Fresh Burger",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
      description: "Juicy burger with fresh ingredients."
    },
    {
      name: "Special Dish",
      image:
        "https://images.unsplash.com/photo-1547592180-85f173990554?w=500",
      description: "A perfect meal for food lovers."
    }
  ];

  return (
    <div className="website">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">🍴 VenobHD</h2>

        <ul>
          <li>Home</li>
          <li>Products</li>
          <li>Gallery</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

        <button className="nav-btn">Order Now</button>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Enjoy Your Family
            <br />
            Time With Our
            <br />
            Delicious Food
          </h1>

          <p>
            Experience the best taste with our freshly
            prepared food and delicious recipes.
          </p>

          <button className="primary-btn">
            Discover More
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="about-text">
          <h2>
            Delicious Food With
            <br />
            Amazing Taste
          </h2>

          <p>
            We provide fresh, healthy and delicious
            food for everyone. Our restaurant offers
            quality food with excellent service.
          </p>

          <button className="secondary-btn">
            Learn More
          </button>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700"
            alt="Delicious food"
          />
        </div>
      </section>

      {/* Food Gallery */}
      <section className="gallery">
        <h2>Our Special Dishes</h2>
        <p className="gallery-subtitle">
          Taste the delicious food made specially for you.
        </p>

        <div className="food-container">
          {foods.map((food, index) => (
            <div className="food-card" key={index}>
              <img src={food.image} alt={food.name} />

              <div className="food-info">
                <h3>{food.name}</h3>
                <p>{food.description}</p>
                <button>Read More</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 VenobHD Restaurant | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default App;