import React from 'react';
import ReactDOM from 'react-dom/client';


const parent =React.createElement('div' , {id:"parent"} , "namaste  React 🚀🚀");
const jsxelement =<h1>this is an jsx heading</h1>
const root=ReactDOM.createRoot(document.getElementById('root'));hq
root.render(jsxelement);



const HeadingComponent =()=>{
    return <h1>functional component </h1>
}