import React, { useCallback, useContext, useEffect, useState } from 'react'
import TogoContext from '../../../../Context/TogoContext';

const Password = () => {
    const context = useContext(TogoContext);
    const { setcafdStatus, setpassword } = context;
    const [formDataPass, setformDataPass] = useState({ password: "", confirmPassword: "" });
    const [blnPass, setblnPass] = useState({ passwordValid: "", confirmPasswordValid: "" });
    const [placeholderPass, setplaceholderPass] = useState({ passwordPh: "", confirmPasswordPh: "" });
    const [parsePass, setparsePass] = useState("");
    const [parseStatus, setparseStatus] = useState("");
    const MIN_LEN = 8;
    const handleOnChange = (e) => {
        setformDataPass({ ...formDataPass, [e.target.name]: e.target.value });
    }
    const handlePassword = useCallback(() => {
        const password = formDataPass.password;
        const confirmPassword = formDataPass.confirmPassword;
        if (password.length === 0 || confirmPassword.length === 0) {
            setplaceholderPass(prev => ({ ...prev, passwordPh: "********", confirmPasswordPh: "********" }));
            setblnPass(prev => ({ ...prev, passwordValid: "", confirmPasswordValid: "" }));
            setparsePass("");
            setparseStatus("false");
        } else if (password.length >= MIN_LEN && confirmPassword.length >= MIN_LEN) {
            if (password === confirmPassword) {
                setblnPass(prev => ({ ...prev, passwordValid: "true", confirmPasswordValid: "true" }));
                setparsePass(formDataPass.confirmPassword);
                setparseStatus("true");
            } else {
                setblnPass(prev => ({ ...prev, passwordValid: "false", confirmPasswordValid: "false" }));
                setparsePass("");
                setparseStatus("false");
            }
        }
        else {
            setblnPass(prev => ({ ...prev, passwordValid: "false", confirmPasswordValid: "false" }));
            setparsePass("");
            setparseStatus("false");
        }
    }, [formDataPass.password, formDataPass.confirmPassword, setplaceholderPass, setblnPass]);
    useEffect(() => {
        handlePassword();
    }, [handlePassword]);
    useEffect(() => {
        setpassword(parsePass);
        setcafdStatus(prev => ({...prev, pwd: parseStatus}));
    }, [parsePass, parseStatus, setpassword, setcafdStatus]);
    return (
        <>
            <div className="col-md-6 ps-0">
                <label htmlFor="inputPassword" className="form-label">Password</label>
                <input
                    type="password"
                    value={formDataPass.password}
                    onChange={handleOnChange}
                    name="password"
                    className={`form-control 
                        ${blnPass.passwordValid === "true"
                        && "is-valid"} 
                            ${blnPass.confirmPasswordValid === "false"
                        && "is-invalid"}`}
                    id="inputPassword"
                    required autoComplete="new-password"
                    placeholder={`${placeholderPass.passwordPh}`}
                    minLength={MIN_LEN} />
                <small id="passwordHelpInline" className="text-muted">
                    At least 8 characters.
                </small>
            </div>
            <div className="col-md-6 p-0">
                <label
                    htmlFor="inputConfirmPassword"
                    className="form-label">Confirm Password</label>
                <input
                    type="password"
                    value={formDataPass.confirmPassword}
                    onChange={handleOnChange}
                    name="confirmPassword"
                    className={`form-control 
                        ${blnPass.confirmPasswordValid === "true"
                        && "is-valid"} ${blnPass.confirmPasswordValid === "false"
                        && "is-invalid"}`}
                    id="inputConfirmPassword"
                    required autoComplete="new-password"
                    placeholder={`${placeholderPass.confirmPasswordPh}`}
                    minLength={MIN_LEN} />
                <small id="passwordHelpInline" className="text-muted">
                    At least 8 characters.
                </small>
            </div>
        </>
    )
}

export default Password
