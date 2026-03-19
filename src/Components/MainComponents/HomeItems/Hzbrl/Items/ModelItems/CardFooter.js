import React from 'react'

const CardFooter = (props) => {
  const {cardFooterStyle, children} = props;
    return (
    <div className={`card-footer ${cardFooterStyle}`}>
      {children}
    </div>
  )
}

export default CardFooter
