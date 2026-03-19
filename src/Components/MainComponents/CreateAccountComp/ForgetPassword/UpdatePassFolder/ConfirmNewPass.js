import React from 'react'

const ConfirmNewPass = (props) => {
    const { onSendData } = props;
    return (
        <div className="form-floating mb-4">
            <input
                type="password"
                className="form-control"
                id="confirmPass"
                placeholder="Confirm Password"
                required minLength={8}
                onChange={(e) => onSendData(e.target.value)}
            />
            <label htmlFor="confirmPass">Confirm New Password</label>
            <div className="invalid-feedback">
                Passwords must be identical.
            </div>
        </div>
    )
}

export default ConfirmNewPass
