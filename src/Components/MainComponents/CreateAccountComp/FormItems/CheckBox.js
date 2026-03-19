import React from 'react'

const CheckBox = (props) => {
    const { valueOne, valueTwo, location, keyValue, handleOnChange, checkValidity } = props;
    return (
        <>
            <div className="form-check">
                <input
                    className={`form-check-input ${checkValidity}`}
                    type="checkbox"
                    value={location}
                    id={`flexCheckIndeterminate ${keyValue}`}
                    key={keyValue}
                    name="boxUseLocation"
                    onChange={handleOnChange}
                />
                <label className="form-check-label" htmlFor="gridCheck">
                    {valueOne}<a href="/"
                        className="text-primary text-decoration-none fw-bold"
                    >{valueTwo}</a>
                </label>
            </div>
        </>
    )
}

export default CheckBox
