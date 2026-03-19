import React, { useContext } from 'react'
import TogoContext from '../../../../Context/TogoContext';

const SubmitButton = () => {
    const context = useContext(TogoContext);
    const { formInputStatus } = context;
    return (
        <div className="d-grid">
            <button
                disabled={formInputStatus === "false"}
                type="submit" className="btn btn-primary btn-lg custom-submit-btn">
                {formInputStatus === "true" ? <p className="fs-6 mb-0">Create Account</p> : <p className="fs-6 mb-0">Check all fields is correct!</p>}
            </button>
        </div>
    )
}

export default SubmitButton
