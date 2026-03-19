import React, { useContext, useEffect, useState, useCallback } from 'react'
import TogoContext from '../../../../Context/TogoContext';

const FirstName = () => {
    const context = useContext(TogoContext);
    const { regex_Fn, setcafdStatus, setfirstName } = context;
    const [formDataFn, setformDataFn] = useState({ firstName: "" });
    const [blnFn, setblnFn] = useState({ firstNameValid: "" });
    const [placeholderFn, setplaceholderFn] = useState({ firstNamePh: "" });
    const [parseFn, setparseFn] = useState("");
    const [parseStatus, setparseStatus] = useState("");
    const handleOnChange = (e) => {
        setformDataFn({ ...formDataFn, [e.target.name]: e.target.value });
    };
    const handleRegExFirstName = useCallback(() => {
        const checkFirstName = formDataFn.firstName;
        if (formDataFn.firstName.length === 0) {
            setplaceholderFn(prev => ({ ...prev, firstNamePh: "Given Name" }));
            setblnFn(prev => ({ ...prev, firstNameValid: "" }));
            setparseFn("");
            setparseStatus("false");
        } else if (checkFirstName.length > 0 && regex_Fn.test(checkFirstName) === true) {
            setblnFn(prev => ({ ...prev, firstNameValid: "true" }));
            setparseStatus("true");
            setparseFn(formDataFn.firstName);
        } else {
            setblnFn(prev => ({ ...prev, firstNameValid: "false" }));
            setparseFn("");
            setparseStatus("false");
        }
    }, [formDataFn.firstName, regex_Fn]);
    useEffect(() => {
        handleRegExFirstName();
    }, [handleRegExFirstName]);
    useEffect(() => {
        setcafdStatus(prev => ({...prev, fn: parseStatus}));
        setfirstName(parseFn);
    }, [parseFn, setfirstName, parseStatus, setcafdStatus]);
    return (
        <>
            <label htmlFor="firstName" className="form-label">First Name</label>
            <input
                type="text"
                value={formDataFn.firstName}
                onChange={handleOnChange}
                name="firstName"
                className={`form-control 
            ${blnFn.firstNameValid === "true"
                    && "is-valid"} 
            ${blnFn.firstNameValid === "false"
                    && "is-invalid"}`}
                id="firstName" required autoComplete="off"
                placeholder={`${placeholderFn.firstNamePh}`}
            />
            <div className={`
            ${blnFn.firstNameValid === "true"
                && "valid-feedback"} 
            ${blnFn.firstNameValid === "false"
                && "invalid-feedback"} 
            ${blnFn.firstNameValid === ""
                && ""}`}>
                {blnFn.firstNameValid === "true" && "Looks good!"}
                {blnFn.firstNameValid === "false" && "Enter a valid name!"}
                {blnFn.firstNameValid === "" && ""}
            </div>
        </>
    )
}

export default FirstName
