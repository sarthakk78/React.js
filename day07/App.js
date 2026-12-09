import React from 'react';
import ReactDOM from 'react-dom/client';

const Header = () => {
    return (
        <div className="header">
            <div className="logo-container">
                <img className="logo" src="https://static.vecteezy.com/system/resources/thumbnails/049/340/456/small_2x/fast-food-delivery-logo-design-template-creative-modern-delivery-service-logo-vector.jpg" />
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    )
}

const RestaurantCard=(props)=>{
    const {name , img,cuisine,rating , address}=props.resData
    return (
        <div className="res-card">
            <img className="card-img" src={img}/>
            <h2>{name}</h2>
            <div>{cuisine.join(", ")}</div>
            <div>{address}</div>
            <span>{rating} ⭐</span>
            

        </div>
    )
}

const resList=[
    {
      "id": 1,
      "name": "The Rustic Olive",
      "img": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
      "cuisine": [
        "Italian",
        "Mediterranean"
      ],
      "price": "$$",
      "rating": 4.6,
      "reviewCount": 342,
      "deliveryTime": "25-35 min",
      "address": "124 MG Road, Nagpur, MH",
      "isOpen": true,
      "featuredDish": "Truffle Mushroom Risotto"
    },
    {
      "id": 2,
      "name": "Spice Route Bistro",
      "img": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
      "cuisine": [
        "North Indian",
        "Mughlai"
      ],
      "price": "$$",
      "rating": 4.8,
      "reviewCount": 518,
      "deliveryTime": "30-40 min",
      "address": "45 Civil Lines, Nagpur, MH",
      "isOpen": true,
      "featuredDish": "Butter Chicken & Garlic Naan"
    },
    {
      "id": 3,
      "name": "Sakura Zen",
      "img": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800",
      "cuisine": [
        "Japanese",
        "Sushi"
      ],
      "price": "$$$",
      "rating": 4.7,
      "reviewCount": 215,
      "deliveryTime": "35-45 min",
      "address": "88 Dharampeth Extension, Nagpur, MH",
      "isOpen": true,
      "featuredDish": "Dragon Roll Platter"
    },
    {
      "id": 4,
      "name": "Taco Fiesta Cantina",
      "img": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800",
      "cuisine": [
        "Mexican",
        "Tex-Mex"
      ],
      "price": "$",
      "rating": 4.3,
      "reviewCount": 189,
      "deliveryTime": "20-30 min",
      "address": "19 Sadar Bazaar, Nagpur, MH",
      "isOpen": true,
      "featuredDish": "Loaded Carne Asada Nachos"
    },
    {
      "id": 5,
      "name": "Le Petit Croissant",
      "img": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800",
      "cuisine": [
        "French",
        "Bakery",
        "Cafe"
      ],
      "price": "$$",
      "rating": 4.9,
      "reviewCount": 410,
      "deliveryTime": "15-25 min",
      "address": "72 Ramdaspeth, Nagpur, MH",
      "isOpen": true,
      "featuredDish": "Almond Croissant & Espresso"
    },
    {
      "id": 6,
      "name": "Dragon Wok Express",
      "img": "https://images.unsplash.com/photo-1552611052-33e04de081de?w=800",
      "cuisine": [
        "Chinese",
        "Asian"
      ],
      "price": "$",
      "rating": 4.2,
      "reviewCount": 276,
      "deliveryTime": "20-30 min",
      "address": "302 Wardha Road, Nagpur, MH",
      "isOpen": false,
      "featuredDish": "Kung Pao Chicken"
    },
    {
      "id": 7,
      "name": "Coastal Catch Seafood",
      "img": "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
      "cuisine": [
        "Seafood",
        "Coastal"
      ],
      "price": "$$$",
      "rating": 4.5,
      "reviewCount": 164,
      "deliveryTime": "40-50 min",
      "address": "11 Ambazari Lake Road, Nagpur, MH",
      "isOpen": true,
      "featuredDish": "Grilled Lemon Herb Pomfret"
    },
    {
      "id": 8,
      "name": "Burger & Barrel",
      "img": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
      "cuisine": [
        "American",
        "Burgers"
      ],
      "price": "$$",
      "rating": 4.4,
      "reviewCount": 395,
      "deliveryTime": "25-35 min",
      "address": "56 Shankarnagar, Nagpur, MH",
      "isOpen": true,
      "featuredDish": "Double Smoked Cheddar Smashburger"
    },
    {
      "id": 9,
      "name": "Dakshin Delights",
      "img": "https://images.unsplash.com/photo-1630383249896-424e482df921?w=800",
      "cuisine": [
        "South Indian",
        "Vegetarian"
      ],
      "price": "$",
      "rating": 4.7,
      "reviewCount": 620,
      "deliveryTime": "15-25 min",
      "address": "210 Pratap Nagar, Nagpur, MH",
      "isOpen": true,
      "featuredDish": "Mysore Masala Dosa"
    },
    {
      "id": 10,
      "name": "Bangkok Street Kitchen",
      "img": "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800",
      "cuisine": [
        "Thai",
        "Street Food"
      ],
      "price": "$$",
      "rating": 4.5,
      "reviewCount": 230,
      "deliveryTime": "30-40 min",
      "address": "94 Bajaj Nagar, Nagpur, MH",
      "isOpen": true,
      "featuredDish": "Pad Thai Noodles"
    },
    {
      "id": 11,
      "name": "Green Bowl Co.",
      "img": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
      "cuisine": [
        "Healthy",
        "Salads",
        "Vegan"
      ],
      "price": "$$",
      "rating": 4.6,
      "reviewCount": 148,
      "deliveryTime": "20-30 min",
      "address": "33 Laxmi Nagar, Nagpur, MH",
      "isOpen": true,
      "featuredDish": "Quinoa & Roasted Avocado Bowl"
    },
    {
      "id": 12,
      "name": "Velvet Hearth Steakhouse",
      "img": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
      "cuisine": [
        "Steakhouse",
        "Continental"
      ],
      "price": "$$$$",
      "rating": 4.8,
      "reviewCount": 290,
      "deliveryTime": "45-55 min",
      "address": "5 Residency Road, Nagpur, MH",
      "isOpen": false,
      "featuredDish": "Prime Ribeye with Garlic Herb Butter"
    }
  ];
const Body=()=>{
    return (
       <div className="body">
        <div className="search">
          searchbar
        </div>
        <div className="res-container">
          { resList.map((res)=>(
            <RestaurantCard  key={res.id} resData={res} />
          ))}
        </div>
       </div>
    )
}
const AppLayout = () => {
    return (
        <div className='app'>
            <Header />
            <Body />
        </div>
    )
}
const root = ReactDOM.createRoot(document.getElementById('root')); 
root.render(<AppLayout />);



