import React, { useCallback, useRef, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const SubmitVerificationCode = (props) => {
    const [verifyCode, setverifyCode] = useState("");
    const [validity, setvalidity] = useState("");
    const [resentValidity, setresentValidity] = useState(false);
    const [timer, settimer] = useState(0);
    const intervalRef = useRef(null);
    const navigate = useNavigate();
    const { displayControl, email, url, setprogress, urlCodeVerify } = props;;
    const handleOnChange = (e) => {
        const newValue = e.target.value;
        setverifyCode(newValue);
        if (newValue === "") {
            setvalidity("");
        } else if (newValue.length >= 1 && newValue.length < 6) {
            setvalidity("is-invalid");
        } else if (newValue.length === 6) {
            setvalidity("is-valid");
        } else {
            setvalidity("is-invalid");
        }
    };
    const countDown = useCallback(() => {
        setresentValidity(true);
        settimer(120);
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => {
            settimer((prevTime) => {
                if (prevTime <= 1) {
                    clearInterval(intervalRef.current);
                    setresentValidity(false);
                    return 0;
                }
                return prevTime - 1;
            })
        }, 1000);

    }, []);
    // Cleanup: Stop the timer if the component unmounts (closes)
    useEffect(() => {
        return () => clearInterval(intervalRef.current);
    }, []);
    const handleResendCode = async (e) => {
        e.preventDefault();
        setprogress(30);
        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email: email })
            })
            setprogress(60);
            if (response.ok) {
                setprogress(100);
                toast.success("Code sent successful");
                countDown();
            } else {
                toast.info("Enter a Valid code!");
                setprogress(100);
            }
        } catch (error) {
            toast.error("Try after 10 min.");
            setprogress(100);
        }
    };
    const handleCodeMatching = async (e) => {
        e.preventDefault();
        setprogress(40);
        try {
            setprogress(70);
            const response = await fetch(urlCodeVerify, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email: email, code: verifyCode })
            })
            if (response.status === 302) {
                navigate("/updatePassword");
                setprogress(100);
            } else if (response.status === 404) {
                toast.info("Enter a valid code!");
                setprogress(100);
            } else {
                toast.error("Try after 5 min.");
                setprogress(100);
            }
        } catch (error) {
            toast.error("Something wrong!....");
            setprogress(100);
        }
    }
    //Helper: Convert time into mm:ss
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const sec = seconds % 60;
        return `${mins.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
    }
    return (
        <div className={`container mt-5 ${displayControl}`}>
            <div className="row justify-content-center">
                <div className="col-md-4">
                    <div className="card shadow-sm">
                        <div className="card-body text-center">
                            <h5 className="card-title mb-3">Verify Your Account</h5>
                            <p className="small text-muted">Enter the 6-digit code sent to your email.</p>

                            <div className="form-group">
                                <input
                                    type="text"
                                    className={`form-control form-control-lg text-center ps-0 pe-0 ${validity}`}
                                    maxLength={6}
                                    placeholder="0 0 0 0 0 0"
                                    name='verifyCode'
                                    value={verifyCode}
                                    onChange={handleOnChange}
                                    style={{
                                        fontWeight: "bold", fontSize: "1.2rem", letterSpacing: "5px"
                                    }}
                                />

                                {/* Bootstrap Feedback Messages */}
                                {validity === "is-valid" && (
                                    <div className="valid-feedback">Code verified successfully!</div>
                                )}
                                {validity === "is-invalid" && (
                                    <div className="invalid-feedback">Incorrect code. Please try again.</div>
                                )}
                            </div>
                            <div className='row p-0 m-0'>
                                <div className='col-6 m-0 p-0'>
                                    <p className='text-start'>
                                        {timer}
                                    </p>
                                </div>
                                <div className='col-6 m-0 p-0 d-flex justify-content-end'>
                                    {resentValidity ? (
                                        <span className="text-muted">Resend in {formatTime(timer)}</span>
                                    ) : (
                                        <a
                                            href='/'
                                            className='text-end'
                                            onClick={handleResendCode}>
                                            Resend code
                                        </a>
                                    )}
                                </div>
                            </div>
                            <button
                                className="btn btn-primary w-100"
                                onClick={handleCodeMatching}
                            >
                                Submit Code
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SubmitVerificationCode
