import React from 'react'

const Heading = (props) => {
    const { headingOne, paragraph } = props;
    return (
        <div className="text-center mb-4">
            <div className="display-6 fw-bold text-primary mb-2">{headingOne}</div>
            <p className="text-muted">{paragraph}</p>
        </div>
    )
}

export default Heading
