import React from 'react';
import {lazy , Suspense} from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';

import Header from './components/Header.js';
import Body from './components/Body.js';
import ResMenu from './components/ResMenu.js';
import About from './components/About.js';
import Contact from './components/Contact.js';
import Error from './components/Error.js';
import Xyz from './components/Xyz.js';
import Cart from './components/Cart.js';




const Grocery=lazy(()=>import("./components/Grocery.js"));

const AppLayout = () => {
    return (
        <div className='app'>
            <Header />
            <Outlet/>
        </div>
    )
}

const appRouter = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
           {
            path: "/",
            element: <Body />,
        },

         {
            path: "/about",
            element: <About />,
        }
            ,
        {
            path: "/contact",
            element: <Contact />
        },
        {
            path: "/restaurants/:id",
            element: <ResMenu/>
        },
        {
            path: "/grocery",
            element: ( <Suspense fallback={<h3> loading.........</h3>}>   <Grocery/></Suspense>  ),
        },
        {
            path: "/xyz",
            element: <Xyz/>,
        },
        {
            path: "/cart",
            element: <Cart/>,
        },
      ],
        errorElement: <Error />
    },

]);


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<RouterProvider router={appRouter} />);



