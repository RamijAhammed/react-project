import React, { useState } from 'react'

export default function TextForm(props) {
   
    const [text, setText] = useState("");
    // conver to uppercase
    const handleUpClick = () => {
        // console.log("Upper case are clicked");
        let newtext = text.toUpperCase();
        setText(newtext);
        props.showAlert("Converted to Uppercase", "success");
    }
    // conver to lowercase
    const handleLoClick = () => {
        let newtext = text.toLowerCase();
        setText(newtext);
        props.showAlert("Converted to Lowercase", "success");
    }
    // clear all text
    const handleClClick = () => {
        let newtext = " ";
        setText(newtext);
        props.showAlert("Text cleared", "success");
    }
    // copy text
    const handleCopyClick = () => {
        navigator.clipboard.writeText(text);
        document.getSelection().removeAllRanges();
        props.showAlert("Copied to clipboard", "success");
    }
    const handleOnChange = (e) => {
        // console.log("On change");
        setText(e.target.value);
    }
    return (
        <>

            <div className='container'style={{color:props.mode ==='light'?'black':'white'}} >
                <h2 className='mb-2'>{props.heading}</h2>
                <div className="mb-3">

                    <textarea  className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor:props.mode ==='light'?'white':'#32203f',color:props.mode ==='light'?'black':'white'}} id="exampleFormControlTextarea1" rows="8"></textarea>
                    <button disabled={text.length === 0} className="btn btn-primary mx-1 my-1"  onClick={handleUpClick}>Convert To UpperCase</button>
                    <button  disabled={text.length === 0} className="btn btn-primary mx-1 my-1 " onClick={handleLoClick}>Convert To LowerCase</button>
                    <button disabled={text.length === 0} className="btn btn-primary mx-1 my-1 " onClick={handleClClick}>Clear All</button>
                    <button  disabled={text.length === 0} className="btn btn-primary mx-1 my-1 " onClick={handleCopyClick}>Copy Text</button>
                    {/* <button className="btn btn-danger mx-1 my-3 " onClick={handleLongestWord}>Find Longest word</button> */}
                </div>
            </div>
            <div className="container my-3" style={{color:props.mode ==='light'?'black':'white'}}>
                <h3>Your Text summary</h3>
                <p>{text.split(" ").filter((element)=>{return element.length !== 0 }).length} words and {text.length} characters</p>
                <p>{0.008 * (text.split(" ").filter((element)=>{return element.length !== 0 }).length)} Minutes you can read</p>
                <h3>Preview</h3>
                <p>{text.length>0?text:"Nothing to preview"}</p>
            </div>
            {/* <div className="container">
                <h3>Longest word</h3>
                <p>{longestWord || "No word found"}</p>
            </div> */}

        </>
    )
}
