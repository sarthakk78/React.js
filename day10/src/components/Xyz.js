import { useEffect, useState } from 'react';

const list=[
    {
        name:'sarthak',
        age:'20',
    },
    {
        name:'neel',
        age:'12',
    },
    {
        name:'akshay',
        age:'33',
    },
];

const Xyz=()=>{
    const [ind , setInd]=useState(null);

    function handleClick (index){
        (ind!=index) ? setInd(index) : setInd(null);
    }
      
    return (
       <> 
       {
        list.map((item , index)=>(
            <div key ={index} className='mainclass'>
               <div className='secmain' onClick={() => handleClick(index)}> 
                       {item.name}
               </div>




             { ind==index ? < div> 
                      {item.age}
               </div> : <> </> }  
            </div>
        ))
       }
        </>

    )
    
}

export default Xyz;

