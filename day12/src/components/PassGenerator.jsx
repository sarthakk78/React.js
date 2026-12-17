import {useState , useEffect , useCallback , useRef} from 'react'

const PassGenerator=()=>{
  const [length , setLength]=useState(8);
  const [isNumAllowed , setIsNumAllowed]=useState(false);
  const [isCharAllowed , setIsCharAllowed]=useState(false);
  const [password, setPassword]=useState('');
  const [copyText , setCopyText]=useState('Copy');


   const makePass=useCallback(()=>{
    let pass="";
    let s="qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM"
    if(isCharAllowed)s+='</>?\!@#$%&*'
    if(isNumAllowed)s+='1234567890';
    for(let i=0;i<length;i++)
    {
         let idx=Math.floor(Math.random()*s.length +1);
         pass+=s.charAt(idx);
    }
    setPassword(pass);
   },[length , isCharAllowed , isNumAllowed])



   const passRef=useRef(null);
   const copyToClip=()=>{
       passRef.current?.select();
       window.navigator.clipboard.writeText(password);
       copyText=='Copy' ? setCopyText('Copied'):setCopyText('Copied');
   }
   useEffect(()=>{
    makePass()
   } , [length , isCharAllowed , isNumAllowed]);

  return (
    <>
    <div className="container">
        <div>

       <input
       className='input-box'
       type="text"
       value={password}
       placeholder='Password'
       readOnly
       ref={passRef}
       
       >
       </input>
       <button className="btn"
       onClick={copyToClip}>
        {copyText}
       </button>
           </div>



      <div className='sec-box'>
        <div className='slider-box'>
            
       
        <label id='num'>
            Select size : 
        </label>
        <input
        className='slider'
        name='num'
        type='range'
        min={8}
        max={50}
        value={length}
        onChange={(e)=>setLength(e.target.value)}

        >
        </input>
        <br/>
        length={length}

      </div>

       <div>
         <input
         className='num'
         type='checkbox'
         onChange={(e)=>{
            setIsNumAllowed(prev=>!prev)
         }}
         >
         </input>
         <label >Number</label>
       </div>
       <div>
         <input
         className='char'
         type='checkbox'
         onChange={(e)=>{
            setIsCharAllowed(prev=>!prev)
         }}
         >
         </input>
         <label >Special Characters </label>
       </div>


 </div>
    </div>
    </>
  )
  
}

export default PassGenerator