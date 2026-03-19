import React from 'react'

const Col = (props) => {
    const {colStyle, children} = props;
    return (
        <div className={`${colStyle}`}>
            {children}
        </div>
    )
}

export default Col
