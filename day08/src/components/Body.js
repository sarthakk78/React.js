import RestaurantCard from '../components/RestaurantCard.js';
import ShimmerRestaurantCard  from '../components/shimmerRestaurantCard.js';
import { useEffect, useState } from 'react';






const Body = () => {

  const [listOfRestaurants, setListOfRestaurant] = useState([]);

useEffect(()=>{
  fetchData()
  },[]
)

  const fetchData = async () => {
    const response = await fetch("http://localhost:8080/SastaSwiggy/getRestaurants");
    const json = await response.json();
   setListOfRestaurant(json);
  }

 

    if(listOfRestaurants.length===0){                   //conditiional rendering
      return (<div className="body">
      <div className="filter">
       
        <button className="filter-btn" > </button>

      </div>
      <div className="res-container">
        {                        
         <><ShimmerRestaurantCard />
         <ShimmerRestaurantCard />
         <ShimmerRestaurantCard />
         <ShimmerRestaurantCard />
         <ShimmerRestaurantCard />
         <ShimmerRestaurantCard />
         <ShimmerRestaurantCard />
         <ShimmerRestaurantCard />
         <ShimmerRestaurantCard />
         <ShimmerRestaurantCard />
         <ShimmerRestaurantCard />
         <ShimmerRestaurantCard />
         <ShimmerRestaurantCard />
         <ShimmerRestaurantCard />
         <ShimmerRestaurantCard />
         <ShimmerRestaurantCard />
         </>
                   
        }
      </div>
    </div>);
    }



  return (
    <div className="body">
      <div className="filter">
         <div className="search">
          <input type="text"  placeholder="Search your favourite Restaurants" className="search-box" />
          <button className="btn2" onClick={()=>{

          }}>Search</button>
        </div>
        <button className="filter-btn" onClick={() => {
          const filteredList = listOfRestaurants.filter(
            (res) => res.rating > 4.5);
          setListOfRestaurant(filteredList)
        }}> Top Rated Restaurants </button>

      </div>
      <div className="res-container">
        {listOfRestaurants.map((res) => (
          <RestaurantCard key={res.id} resData={res} />
        ))}
      </div>
    </div>
  )
}


export default Body;