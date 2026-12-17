import { useParams } from "react-router-dom";
import { useEffect,  useState } from 'react';

// custom hook
const useRestaurantMenu=(id)=>{
    const [resInfo , setResInfo]=useState(null);

      const fetchdata=async()=>{
      const URL='http://localhost:8080/sastaswiggy/getRestaurants/'+id;
      const res=await fetch(URL)
      const data=await res.json();
      setResInfo(data);
      }
      
    useEffect(()=>{
      fetchdata();
    } , [])
    return resInfo;
}


export default useRestaurantMenu;