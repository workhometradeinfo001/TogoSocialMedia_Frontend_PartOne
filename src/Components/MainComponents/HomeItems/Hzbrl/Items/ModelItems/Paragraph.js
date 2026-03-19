import React from 'react'

const Paragraph = (props) => {
    const { pClassName, pStyle, pText } = props;
    return (
        <p
            className={`${pClassName}`}
            style={pStyle}
        >
            {pText}
        </p>
    )
}

export default Paragraph
