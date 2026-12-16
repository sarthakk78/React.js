import { Suspense, useEffect, useState } from 'react';
import {Link} from 'react-router-dom'



const Header = () => {
    const [login, setLogin] = useState("Login");
    return (

        
        <div className="header">

            <div className="logo-container">
                <img className="logo" src="https://static.vecteezy.com/system/resources/thumbnails/049/340/456/small_2x/fast-food-delivery-logo-design-template-creative-modern-delivery-service-logo-vector.jpg" />
            </div>
            <div className="nav-items">
                <ul>
                    
                    <li> <Link to ="/">  Home</Link></li>
                    <li> <Link to ="/about">  About Us </Link></li>
                    <li> <Link to ="/contact"> Contact Us</Link></li>
                    <li> <Link to ="/grocery"> Grocery</Link></li>
                    <li> <Link to ="/cart"> Cart</Link></li>
                   

                    
                    <button className="filter-btn" onClick={() => {         
                  login =="Login" ? setLogin("Logout") : setLogin("Login");
        }}> {login}</button>
                </ul>
            </div>
        </div>
    )
}

export default Header;