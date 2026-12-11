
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

export default RestaurantCard;
