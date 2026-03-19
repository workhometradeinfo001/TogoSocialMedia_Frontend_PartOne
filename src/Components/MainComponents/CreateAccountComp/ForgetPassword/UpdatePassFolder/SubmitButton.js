import React from 'react'

const SubmitButton = (props) => {
    const { textButton, handleOnClick, btnDisable } = props;
    return (
        <button
            className="btn btn-primary btn-lg w-100 shadow-sm"
            type="submit"
            onClick={handleOnClick}
            disabled={btnDisable}
        >
            {textButton}
        </button>
    )
}

export default SubmitButton
