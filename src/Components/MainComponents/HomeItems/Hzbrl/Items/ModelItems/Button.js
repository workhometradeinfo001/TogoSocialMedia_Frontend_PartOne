import React from 'react'

const Button = (props) => {
    const { btnText, btnStyle,
        btnClassName, btnStyleImg
    } = props;
    return (
        <button
            className={`btn ${btnClassName}`}
            style={btnStyle}
        >
            {btnStyleImg}{btnText}
        </button>
    )
}

export default Button
