import React from 'react'

const NewPassword = (props) => {
    const { onSendData, 
        label, 
        headingFive, 
     } = props;
    return (
        <div className="form-floating mb-3">
            <input 
            type="password" 
            className={`form-control`} 
            id="newPass" 
            placeholder="Password" 
            required minLength={8}
            onChange={(e)=> onSendData(e.target.value)}
            />
            <label htmlFor="newPass">{label}</label>
            <div className="form-text px-1">{headingFive}</div>
        </div>
    )
}

export default NewPassword
