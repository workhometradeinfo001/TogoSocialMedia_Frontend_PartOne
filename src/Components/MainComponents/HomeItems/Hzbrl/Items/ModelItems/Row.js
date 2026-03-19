import React from 'react'

const Row = (props) => {
    const {mainStyle, children} = props;
  return (
    <div className={`row ${mainStyle}`}>
      {children}
    </div>
  )
}

export default Row
