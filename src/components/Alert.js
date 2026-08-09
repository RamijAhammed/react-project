import React from 'react'

function Alert(props) {
    const captitalize = (word) => {
        const lower = word.toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1);
    }
    return (
        <div style={{height:'50px'}}>

            {props.alert && <div>
                <div>
                    <div className={`alert alert-${props.alert.type}`} role="alert">
                        {captitalize(props.alert.type)} : {props.alert.msg}
                    </div>
                </div>
            </div >}
        </div>
    )
}

export default Alert
