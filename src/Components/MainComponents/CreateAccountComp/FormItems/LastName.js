import React, { useCallback, useContext, useEffect, useState } from 'react'
import TogoContext from '../../../../Context/TogoContext';

const LastName = () => {
    const context = useContext(TogoContext);
    const { regex_Ln, setcafdStatus, setlastName } = context;
    const [formDataLn, setformDataLn] = useState({ lastName: "" });
    const [blnLn, setblnLn] = useState({ lastNameValid: "" });
    const [placeholderLn, setplaceholderLn] = useState({ lastNamePh: "" });
    const [parseLn, setparseLn] = useState("");
    const [parseStatus, setparseStatus] = useState("");
    const handleOnChange = (e) => {
        setformDataLn({ ...formDataLn, [e.target.name]: e.target.value });
        if (blnLn.lastNameValid === "true") {
            setcafdStatus(prev => ({ ...prev, ln: "true" }));
            setlastName(formDataLn.lastName);
        }
    }
    const handleRegExLastName = useCallback(() => {
        const checkLastName = formDataLn.lastName;
        if (checkLastName.length === 0) {
            setplaceholderLn(prev => ({ ...prev, lastNamePh: "Family Name" }));
            setblnLn(prev => ({ ...prev, lastNameValid: "" }));
            setparseLn("");
            setparseStatus("false");
        } else if (checkLastName.length > 0 && !regex_Ln.test(checkLastName)) {
            setblnLn(prev => ({ ...prev, lastNameValid: "false" }));
            setparseLn("");
            setparseStatus("false");
        } else {
            setblnLn(prev => ({ ...prev, lastNameValid: "true" }));
            setparseLn(formDataLn.lastName);
            setparseStatus("true");
        }
    }, [formDataLn.lastName, regex_Ln, setparseLn, setparseStatus]);
    useEffect(() => {
        handleRegExLastName();
    }, [handleRegExLastName]);
    useEffect(()=>{
        setlastName(parseLn);
        setcafdStatus(prev => ({...prev, ln: parseStatus}));
    }, [parseLn, parseStatus, setlastName, setcafdStatus]);
    return (
        <>
            <label htmlFor="lastName" className="form-label">Last Name</label>
            <input
                type="text"
                value={formDataLn.lastName}
                onChange={handleOnChange}
                name="lastName"
                className={`form-control 
            ${blnLn.lastNameValid === "true"
                    && "is-valid"} 
            ${blnLn.lastNameValid === "false"
                    && "is-invalid"}`}
                id="lastName"
                required autoComplete="on"
                placeholder={`${placeholderLn.lastNamePh}`}
            />
            <div className={`
            ${blnLn.lastNameValid === "true"
                && "valid-feedback"} 
            ${blnLn.lastNameValid === "false"
                && "invalid-feedback"} 
            ${blnLn.lastNameValid === ""
                && ""}`}>
                {blnLn.lastNameValid === "true" && "Looks good!"}
                {blnLn.lastNameValid === "false" && "Enter a valid name!"}
                {blnLn.lastNameValid === "" && ""}
            </div>
        </>
    )
}

export default LastName
