
import React, { useState } from 'react';


import {
 
  FaShoppingCart,
  FaPlus,
  FaUtensils,
  FaStar
} from 'react-icons/fa';

const foodItems = [
  {
    id: 1,
    name: 'Classic Butter Popcorn',
    category: 'Popcorn',
    description: 'Freshly popped popcorn with rich buttery flavour.',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=600'
  },
  {
    id: 2,
    name: 'Caramel Popcorn',
    category: 'Popcorn',
    description: 'Crunchy popcorn coated with sweet caramel.',
    price: 3000,
    image: 'https://images.unsplash.com/photo-1621447504864-d8686e12698c?w=600'
  },
  {
    id: 3,
    name: 'Cheese Nachos',
    category: 'Snacks',
    description: 'Crispy nachos served with delicious cheese sauce.',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=600'
  },
  {
    id: 4,
    name: 'Classic Hot Dog',
    category: 'Snacks',
    description: 'A tasty hot dog topped with delicious sauces.',
    price: 4000,
    image: 'https://images.unsplash.com/photo-1612392062631-94dd858cba88?w=600'
  },
  {
    id: 5,
    name: 'Fresh Orange Juice',
    category: 'Drinks',
    description: 'Refreshing orange juice served chilled.',
    price: 2000,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600'
  },
  {
    id: 6,
    name: 'Chocolate Milkshake',
    category: 'Drinks',
    description: 'Creamy chocolate milkshake for a sweet treat.',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600'
  },
  {
    id: 7,
    name: 'Vanilla Ice Cream',
    category: 'Desserts',
    description: 'Smooth and creamy vanilla ice cream.',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600'
  },
  {
    id: 8,
    name: 'Movie Combo',
    category: 'Combos',
    description: 'Large popcorn, two drinks and a tasty snack.',
    price: 8000,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600'
  }
];

const categories = [
  'All',
  'Popcorn',
  'Snacks',
  'Drinks',
  'Desserts',
  'Combos'
];

function FoodAndDrink() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [cartCount, setCartCount] = useState(0);

  const filteredItems = foodItems.filter((item) => {
    return activeCategory === 'All' ||
      item.category === activeCategory;
  });

  const addToOrder = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="food-page">

      {/* Hero Section */}
      <section className="food-hero">

        <div className="food-hero-content">

          <span className="food-tag">FOOD & DRINKS</span>

          <h1>
            Make Your Movie
            <span>Experience Tastier!</span>
          </h1>

          <p>
            Enjoy delicious snacks, refreshing drinks and tasty
            treats while watching your favourite movies.
          </p>

          <a href="#food-menu" className="food-hero-btn">
            Explore Menu <FaUtensils />
          </a>

        </div>

        <div className="food-hero-image">
          <img
            src="https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=800"
            alt="Fresh cinema popcorn"
          />
        </div>

      </section>

      {/* Menu Heading */}
      <section className="food-menu" id="food-menu">

        <div className="food-menu-heading">

          <div>
            <span className="food-small-title">OUR MENU</span>
            <h2>Explore Our Delicious Menu</h2>
            <p>
              Find your favourite movie snacks and refreshments.
            </p>
          </div>

          <div className="food-cart">
            <FaShoppingCart />
            <span>My Order</span>
            <strong>{cartCount}</strong>
          </div>

        </div>

        {/* Categories */}
        <div className="food-categories">

          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? 'food-category active'
                  : 'food-category'
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Food Cards */}
        <div className="food-grid">

          {filteredItems.map((item) => (
            <div className="food-card" key={item.id}>

              <div className="food-card-image">
                <img src={item.image} alt={item.name} />

                <span className="food-card-category">
                  {item.category}
                </span>
              </div>

              <div className="food-card-content">

                <div className="food-rating">
                  <FaStar />
                  <span>MovieNest Favourite</span>
                </div>

                <h3>{item.name}</h3>

                <p>{item.description}</p>

                <div className="food-card-bottom">

                  <h4>
                    ₦{item.price.toLocaleString('en-NG')}
                  </h4>

                  <button onClick={addToOrder}>
                    <FaPlus /> Add
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* Special Combo Section */}
      <section className="food-special">

        <div className="food-special-image">
          <img
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800"
            alt="Movie night food combo"
          />
        </div>

        <div className="food-special-content">

          <span>SPECIAL OFFER</span>

          <h2>Make It a Movie Combo!</h2>

          <p>
            Get your favourite popcorn, refreshing drinks and
            delicious snacks together. Everything you need
            for the perfect movie experience.
          </p>

          <h3>Starting from ₦8,000</h3>

          <button
            className="food-special-btn"
            onClick={addToOrder}
          >
            Order Your Combo <FaShoppingCart />
          </button>

        </div>

      </section>

      {/* Bottom Section */}
      <section className="food-bottom">

        <FaUtensils />

        <h2>Great Movies Deserve Great Snacks!</h2>

        <p>
          Sit back, relax and enjoy every moment with your
          favourite MovieNest treats.
        </p>

      </section>

    </div>
  );
}

export default FoodAndDrink;
