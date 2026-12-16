import { useParams } from "react-router-dom";
// import { useEffect,  useState } from 'react';
import ShimmerRestaurantCard  from './shimmerRestaurantCard.js';
import useRestaurantMenu from '../../utils/useRestaurantMenu.js'
import CartContext from "../../utils/CartContext.js";
import { useContext } from "react";



const ResMenu=()=>{

    const {CartContext}=useContext(CartContext);
 
  
  const {id}=useParams();

  const menu=useRestaurantMenu(id);
  
    
    
    if(!menu) return <ShimmerRestaurantCard/>
    
    return (
    <div className="menu-page">
      {/* Restaurant Hero Card */}
      <header className="res-hero">
        <div className="res-hero__media">
          <img
            src={menu.img}
            alt={menu.name}
            className="res-hero__img"
          />
          <span
            className={`res-hero__status ${
              menu.isOpen ? 'res-hero__status--open' : 'res-hero__status--closed'
            }`}
          >
            {menu.isOpen ? 'Open Now' : 'Closed'}
          </span>
        </div>

        <div className="res-hero__content">
          <div className="res-hero__top">
            <div>
              <h1 className="res-hero__title">{menu.name}</h1>
              <p className="res-hero__cuisines">
                {menu.cuisine?.join(' • ')}
              </p>
              <p className="res-hero__address">{menu.address}</p>
            </div>

            <div className="res-hero__rating-box">
              <div className="res-hero__rating">★ {menu.rating}</div>
              <div className="res-hero__reviews">
                {menu.reviewCount} reviews
              </div>
            </div>
          </div>

          <div className="res-hero__meta">
            <span className="meta-pill">🕒 {menu.deliveryTime}</span>
         
            {menu.featuredDish && (
              <span className="meta-pill meta-pill--featured">
                ⭐ Featured: {menu.featuredDish}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Dishes Section */}
      <section className="menu-section">
        <div className="menu-section__header">
          <h2 className="menu-section__title">Recommended Menu</h2>
          <span className="menu-section__count">
            {menu.dishes?.length || 0} items
          </span>
        </div>

        <div className="dish-list">
          {menu.dishes?.map((dish) => (
            <article key={dish.id} className="dish-card">
              <div className="dish-card__info">
                <div className="dish-card__badges">
                  <span
                    className={`diet-icon ${
                      dish.isVeg ? 'diet-icon--veg' : 'diet-icon--nonveg'
                    }`}
                    title={dish.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                  >
                    <span className="diet-icon__dot" />
                  </span>
                  <span className="dish-card__category">{dish.category}</span>
                </div>

                <h3 className="dish-card__name">{dish.name}</h3>
                <p className="dish-card__desc">{dish.description}</p>
              </div>

              <div className="dish-card__action">
                <span className="dish-card__price">₹{dish.price}</span>
                <button
                  type="button"
                  className="dish-card__add-btn"
                  disabled={!menu.isOpen}
                  onClick={()=>{
                       CartContext.push(dish.id);
                       console.log(CartContext);
                  }}
                >
                  ADD +
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
    )
  }

  export default ResMenu;