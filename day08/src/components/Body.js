import RestaurantCard from '../components/RestaurantCard.js';
import ShimmerRestaurantCard  from '../components/shimmerRestaurantCard.js';
import { useEffect, useState } from 'react';






const Body = () => {

  const [listOfRestaurants, setListOfRestaurant] = useState([]);
  const [filteredRestaurant, setFilteredRestaurant] = useState([]);
  const [searchText, setSearchText] = useState("");

useEffect(()=>{
  fetchData()
  },[]
)

  const fetchData = async () => {
    const response = await fetch("http://localhost:8080/SastaSwiggy/getRestaurants");
    let jsonData = await response.json();
    console.log(jsonData);
   setListOfRestaurant(jsonData);
   setFilteredRestaurant(jsonData);
   
  
  }

 

    if(filteredRestaurant.length===0){                   //conditiional rendering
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
          <input type="text"  placeholder="Search your favourite Restaurants" className="search-box" value={searchText} onChange={(e)=>{
            setSearchText(e.target.value);
          }} />
          
          <button className="btn2" onClick={()=>{
            const  filteredList=listOfRestaurants.filter(
              (res)=>       res.name.toLowerCase().includes(searchText.toLowerCase())  )
            setFilteredRestaurant(filteredList);

          }}>Search</button>
        </div>
        <button className="filter-btn" onClick={() => {
          const filteredList = listOfRestaurants.filter(
            (res) => res.rating > 4.5);
          setFilteredRestaurant(filteredList)
        }}> Top Rated Restaurants </button>

      </div>
      <div className="res-container">
        {filteredRestaurant.map((res) => (
          <RestaurantCard key={res.id} resData={res} />
        ))}
      </div>
    </div>
  )
}


export default Body;