import React from 'react'

const ModifyDiv = (props) => {
  const {children, modifyDivStyle} = props;
    return (
    <div className={`${modifyDivStyle}`}>
      {children}
    </div>
  )
}

export default ModifyDiv
