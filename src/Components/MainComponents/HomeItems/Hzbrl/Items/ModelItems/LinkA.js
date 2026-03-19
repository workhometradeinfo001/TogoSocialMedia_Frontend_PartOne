import React from 'react'

const LinkA = (props) => {
    const { children, linkStyle,
        linkClassName, linkHref } = props;
    return (
        <a
            className={`${linkClassName}`}
            href={linkHref}
            style={linkStyle}
        >
            {children}
        </a>
    )
}

export default LinkA
