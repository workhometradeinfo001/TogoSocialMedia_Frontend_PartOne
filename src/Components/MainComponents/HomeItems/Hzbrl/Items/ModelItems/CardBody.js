import React from 'react'

const CardBody = (props) => {
  const {cardBodyStyle, children} = props;
    return (
    <div className={`card-body ${cardBodyStyle}`}>
      {children}
    </div>
  )
}

export default CardBody
