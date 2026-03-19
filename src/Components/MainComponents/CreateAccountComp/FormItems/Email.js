import React, { useState, useContext, useEffect, useMemo, useCallback } from 'react'
import TogoContext from '../../../../Context/TogoContext';
import { toast } from 'react-toastify';

const Email = () => {
    const context = useContext(TogoContext);
    const { setcafdStatus, setemail, host } = context;
    const regex_email = useMemo(() => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, []);
    const [formDataEmail, setformDataEmail] = useState({ email: "" });
    const [blnEmail, setblnEmail] = useState({ emailValid: "" });
    const [placeholderEmail, setplaceholderEmail] = useState({ emailPh: "" });
    const handleOnChange = (e) => {
        setformDataEmail({ ...formDataEmail, [e.target.name]: e.target.value });
    };
    const useDebouncing = (value, delay = 500) => {
        const [debounced, setDebounced] = useState(value);
        useEffect(() => {
            const timer = setTimeout(() => {
                setDebounced(value);
            }, delay);
            return () => clearTimeout(timer);
        }, [value, delay]);
        return debounced;
    };
    const debouncedEmail = useDebouncing(formDataEmail.email, 500);

    const fetchEmail = useCallback(async (targetEmail) => {
        try {
            const response = await fetch(`${host}/register/verifyEmail`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: targetEmail })
            });

            if (response.status === 302) {
                setblnEmail({ emailValid: "exist" });
                setemail("");
                setcafdStatus(prev => ({...prev, email: "false"}));
            } else {
                setblnEmail({ emailValid: "true" });
                setemail(targetEmail);
                setcafdStatus(prev => ({ ...prev, email: "true" }));
            }
        } catch (error) {
            toast.error("Server connection failed");
        }
    }, [setemail, setcafdStatus, host]);

    // 3. The Controller Effect
    useEffect(() => {
        const emailToTest = debouncedEmail.trim();
        // Reset if empty
        if (emailToTest.length === 0) {
            setplaceholderEmail({ emailPh: "you@gmail.com" });
            setblnEmail({ emailValid: "" });
            return;
        }
        // Check Regex
        if (regex_email.test(emailToTest)) {
            // Only fetch if regex passes
            setblnEmail(prev => ({ ...prev, emailValid: "testing" }));
            fetchEmail(emailToTest);
        } else {
            // Failed regex
            setblnEmail(prev => ({ ...prev, emailValid: "false" }));
        }
    }, [debouncedEmail, regex_email, fetchEmail]);

    return (
        <>
            <label htmlFor="inputEmail" className="form-label">Email Address</label>
            <input
                type="email"
                value={formDataEmail.email}
                onChange={handleOnChange}
                name="email"
                className={`form-control 
        ${blnEmail.emailValid === "true" && "is-valid"} 
        ${blnEmail.emailValid === "false" && "is-invalid"}
        ${blnEmail.emailValid === "exist" && "is-invalid"}
    `}
                id="inputEmail"
                placeholder={placeholderEmail.emailPh}
                required
                autoComplete="new-email"
            />
            <div className={`
                ${formDataEmail.email.length === 0 && ""} 
                ${blnEmail.emailValid === "true"
                && "valid-feedback"} 
                ${blnEmail.emailValid === "false"
                && "invalid-feedback"} 
                ${blnEmail.emailValid === "exist"
                && "invalid-feedback"}`}
            >
                {blnEmail.emailValid === "true" && "Looks good"}
                {blnEmail.emailValid === "exist" && "Email already exist!"}
                {blnEmail.emailValid === "false" && ""}
            </div>
        </>
    )
}

export default Email
