import React from 'react'

const Card = (props) => {
    const {children, cardStyle} = props;
  return (
    <div className={`card ${cardStyle}`}>
      {children}
    </div>
  )
}

export default Card
