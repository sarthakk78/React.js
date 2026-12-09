import RestaurantCard from '../components/RestaurantCard.js';
import resList from '../../utils/Restaurants.js';
import {useState} from 'react';






const Body=()=>{

  const [listOfRestaurants , setListOfRestaurant]=useState([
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
      "name": "The Rustic Olive",
      "img": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
      "cuisine": [
        "Italian",
        "Mediterranean"
      ],
      "price": "$$",
      "rating": 4,
      "reviewCount": 342,
      "deliveryTime": "25-35 min",
      "address": "124 MG Road, Nagpur, MH",
      "isOpen": true,
      "featuredDish": "Truffle Mushroom Risotto"
    }
  ])
    return (
       <div className="body">
        <div className="filter">
          <button className="filter-btn" onClick={()=>{
            const filteredList=listOfRestaurants.filter(
              (res)=>res.rating>4 );
            setListOfRestaurant(filteredList )
            // setListOfRestaurant([]);
           
          }}> Top Rated Restaurants </button>
        </div>
        <div className="res-container">
          { listOfRestaurants.map((res)=>(
            <RestaurantCard  key={res.id} resData={res} />
          ))}
        </div>
       </div>
    )
}


export default Body;