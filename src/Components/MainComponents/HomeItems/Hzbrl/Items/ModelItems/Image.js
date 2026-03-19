import React from 'react'

const Image = (props) => {
    const { imgSrc, imgClassName,
        imgAlt, imgStyle } = props;
    return (
        <img
            src={`${imgSrc}`}
            className={`${imgClassName}`}
            alt={`${imgAlt}`}
            style={imgStyle}
        />
    )
}

export default Image
