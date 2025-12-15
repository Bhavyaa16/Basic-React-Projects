import React, { useState } from "react";

function InputBox(props){
    const [input,changeInput]=useState('');
    
    return <>
        <input 
            type='text' 
            value={input} 
            onChange={e=>{changeInput(e.target.value) }}
            onKeyDown={(e)=>{
                if(e.key==="Enter"){
                 if(input!==""){
                    props.addList(input)
                    changeInput("")
                    }
                } }}
            
            placeholder="Enter your task"></input>
        <button onClick={
            ()=>{
                if(input!=="") props.addList(input)
                changeInput("")
            }

        }>+</button>
    
    </>

}
export default InputBox;