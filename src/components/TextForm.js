import React from 'react'

export default function TextForm(props) {
    return (
        <>
        
            <div>
                <h2>{props.heading}</h2>
                <div className="mb-3">
                    
                    <textarea className="form-control" id="exampleFormControlTextarea1" rows="8"></textarea>
                    <button  className="btn btn-primary my-3">Convert To UpperCase</button>
                </div>
            </div>

        </>
    )
}
