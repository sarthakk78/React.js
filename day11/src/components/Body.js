import RestaurantCard  , {usePromoted} from './RestaurantCard.js';
import ShimmerRestaurantCard  from './shimmerRestaurantCard.js';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useOnlineStatus from '../../utils/useOnlineStatus.js'
import NoConnection from './noConnection.js'






const Body = () => {

  const [listOfRestaurants, setListOfRestaurant] = useState([]);
  const [filteredRestaurant, setFilteredRestaurant] = useState([]);
  const [searchText, setSearchText] = useState("");

  const OpenRes=usePromoted(RestaurantCard);

useEffect(()=>{
  fetchData()
  },[]
)

  const fetchData = async () => {
    const response = await fetch("http://localhost:8080/SastaSwiggy/getRestaurants");
    const jsonData = await response.json();
   setListOfRestaurant(jsonData);
   setFilteredRestaurant(jsonData);
   
  
  }
  const onlineStatus=useOnlineStatus();
  if(onlineStatus==false) return (<NoConnection/>)
 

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
           <Link key={res.id} to={`/restaurants/${res.id}`} className="res-link">
            {res.isOpen ?   <OpenRes resData={res}/> :   <RestaurantCard resData={res} />}
    
    </Link>
        ))}
      </div>
    </div>
  )
}


export default Body;