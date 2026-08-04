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
        props.showAlert("Copied to clipboard", "success");
    }
    const handleOnChange = (e) => {
        // console.log("On change");
        setText(e.target.value);
    }
    return (
        <>

            <div className='container'style={{color:props.mode ==='light'?'black':'white'}} >
                <h2>{props.heading}</h2>
                <div className="mb-3">

                    <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor:props.mode ==='light'?'white':'gray',color:props.mode ==='light'?'black':'white'}} id="exampleFormControlTextarea1" rows="8"></textarea>
                    <button className="btn btn-primary mx-1 my-3"  onClick={handleUpClick}>Convert To UpperCase</button>
                    <button className="btn btn-primary mx-1 my-3 " onClick={handleLoClick}>Convert To LowerCase</button>
                    <button className="btn btn-primary mx-1 my-3 " onClick={handleClClick}>Clear All</button>
                    <button className="btn btn-primary mx-1 my-3 " onClick={handleCopyClick}>Copy Text</button>
                    {/* <button className="btn btn-danger mx-1 my-3 " onClick={handleLongestWord}>Find Longest word</button> */}
                </div>
            </div>
            <div className="container my-3" style={{color:props.mode ==='light'?'black':'white'}}>
                <h3>Your Text summary</h3>
                <p>{text.split(" ").length - 1} words and {text.length} characters</p>
                <p>{0.008 * (text.split(" ").length - 1)} Minutes you can read</p>
                <h3>Preview</h3>
                <p>{text.length>0?text:"Enter Something Here"}</p>
            </div>
            {/* <div className="container">
                <h3>Longest word</h3>
                <p>{longestWord || "No word found"}</p>
            </div> */}

        </>
    )
}
