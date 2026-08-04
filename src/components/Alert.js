import React from 'react'

function Alert(props) {
    const captitalize=(word)=>{
        const lower =word.toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1);
    }
    return (
        props.alert && <div>
            <div>
                <div className={`alert alert-${props.alert.type}`} role="alert">
                    {captitalize(props.alert.type)} : {props.alert.msg}
                </div>
            </div>
            {/* // /* <div className="alert alert-primary d-flex align-items-center" role="alert">
            //     <svg className="bi flex-shrink-0 me-2" role="img" aria-label="Info:"><use xlink:href="#info-fill" /></svg>
            //     <div>
            //         An example alert with an icon
            //     </div>
            // </div> */ }

        </div >
    )
}

export default Alert
