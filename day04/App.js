
// const root =document.getElementById('root');

// const h1=document.createElement('h1');
// h1.innerHTML="Hello World!!";

// root.appendChild(h1);




// const h1=React.createElement('h1' , {id:"sarthak"} , "HELLOOO WORLD FROM REACT!!");
// const root=ReactDOM.createRoot(document.getElementById('root'));
// root.render(h1);
// const root=ReactDOM.createRoot(document.getElementById('root'));
// root.render(h1);



const parent =React.createElement('div' , {id:"parent"} ,  React.createElement('div' , {id:"child"} , React.createElement('h1' , {}, "ITS AN H! TAGG !" )));

const root=ReactDOM.createRoot(document.getElementById('root'));
root.render(parent);