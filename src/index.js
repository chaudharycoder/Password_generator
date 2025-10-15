import React, { useCallback, useEffect, useState } from "react";
import ReatDOM from "react-dom/client"

const root1=ReatDOM.createRoot(document.getElementById("root"));


function Main()
{
    const [password,setpassword]=useState("ankit")
    const [length,setlength]=useState(5);
    const [numberchange,setnumberchange]=useState(false)
    const [charchange,setcharchange]=useState(false)
    

    //password change hone pe generatepassword pe koi fark nhi hoga
    //length,numberchange,charchange pe fark parega 

    //setpassword,setlength,setnumberchange,setcharchange  sabhi ek bar create hota aur refrence store rahta hai
    //but password,length numbercahnge etc bar bar create hotahai

    const generatePassword=useCallback(()=>{
       
       
            let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
            if(numberchange)
            {
                str+="0123456789"
            }
            if(charchange)
            {
                str+="+-}{*%$#@`()"
            }
    
            let pass=""
          
            for(let i=0;i<length;i++)
            {
               pass+=str[Math.floor(Math.random()*str.length)]
            }
            setpassword(pass)
           
        
    },[length,charchange,numberchange])
    
   useEffect(()=>{
     generatePassword()
    },[generatePassword])

    return (
       <div className="box">
        <div id="box1">
        <h1>{password}</h1>
        <div>
            <input type="range" min={5} max={35} value={length} onChange={(e)=>setlength(e.target.value)}/>
            <label>Length is {length}</label>
            <input type="checkbox" defaultChecked={numberchange} onClick={()=>setnumberchange(prev=>!prev)} />
            <label >Number</label>
            <input type="checkbox"defaultChecked={charchange} onClick={(prev)=>setcharchange(prev=>!prev)} />
            <label >symbol</label>
        </div>
        </div>
        
       </div>
    )
}




root1.render(<Main/>)