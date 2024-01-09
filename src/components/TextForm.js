import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");
  const handleUpClick = () => {
    console.log("uppercase clicked");
    let newtext = text.toUpperCase();
    setText(newtext);
props.showAlert("Changed to Uppercase","success");
  };
  const handleOnChange = (event) => {
    setText(event.target.value);

    
  };
  const handleLoClick=()=>{
    let newtext=text.toLowerCase();
    setText(newtext);

    props.showAlert("Changed to Lowercase","success");
  }
const handleCopy=()=>{
var text=document.getElementById("exampleFormControlTextarea1");
text.select();
navigator.clipboard.writeText(text.value);

props.showAlert("Copied to clipboard","success");

}
  const handleClear=()=>{
    let newText=("");
    setText(newText)
    props.showAlert("Cleared","success");
  }

  const handleExtraSpaces=()=>{
let newtext=text.split(/[  ]+/);
setText(newtext.join(" "))
props.showAlert("All Extra Spaces Removed","success");


  }

  const handleCapitalized=()=>{

let arr=[];
 arr =text.split(" ");
for(var i=0;i<arr.length;i++)
{arr[i]=arr[i].charAt(0).toUpperCase()+arr[i].slice(1);

}
setText(arr.join(" "));
props.showAlert("All First Letter Capitalized","success");

  }

  return (
    
      <  >
        <div className={`mb-3 container text-${props.mode==='light'?'dark':'light'} `}>
          <h2 >Enter Your Text</h2>

          <textarea
            className="form-control text-dark"
            value={text}
            id="exampleFormControlTextarea1"
            onChange={handleOnChange}
            rows="8"
          ></textarea>
          
          <button className="btn btn-primary my-2 mx-2" onClick={handleUpClick}>Change To UpperCase</button> 
          
          <button className="btn btn-primary  my-2 mx-2" onClick={handleLoClick}>Change To LowerCase</button> 
          <button className="btn btn-primary  my-2 mx-2" onClick={handleClear}>Clear</button> 
          <button className="btn btn-primary  my-2 mx-2" onClick={handleCapitalized}>Capitalized</button> 
          <button className="btn btn-primary  my-2 mx-2" onClick={handleLoClick}>Download Text</button> 
          <button className="btn btn-primary  my-2 mx-2" onClick={handleCopy}>Save To Clipboard</button> 
          <button className="btn btn-primary  my-2 mx-2" onClick={handleExtraSpaces}>Remove Extra Spaces</button> 
        </div>

        <div className={`container my-3 text-${props.mode==='light'?'dark':'light'} `} ><h2>Your Text Summary</h2>
        <p>{text.split(" ").length} words and  {text.length} characters</p>
        
    <h2>Preview</h2>
        <p>{text}</p>
        </div>
      
    </>
  );
}
