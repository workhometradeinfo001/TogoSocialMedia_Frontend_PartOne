
import { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom"
import TogoContext from "../Context/TogoContext";
import { useGoogleLogin } from "@react-oauth/google";
const LoginSignup = (props) => {
    const { setprogress } = props;
    const context = useContext(TogoContext);
    const { notify, settoastMessage, host, transferData } = context;
    const navigate = useNavigate();
    useEffect(() => {
        if (localStorage.getItem("access_token")) {
            navigate("/home");
        }
    }, [navigate])
    const [loginForm, setloginForm] = useState({ email: "", password: "" });
    // const googleAuthEndPoint = `/oauth2/authorization/google`;
    const googleAuthEndPoint = `/auth/google`;
    const urlGoogleOAuth = `${host}${googleAuthEndPoint}`;

    // const login = ()=>{
    //     window.location.href = urlGoogleOAuth;
    //     // Redirect directly to your Spring Boot OAuth2 endpoint on Azure
    // // window.location.href = "https://togobasicauth-h8h7fwe5fxcubray.southeastasia-01.azurewebsites.net/oauth2/authorization/google";
    // }
    const login = useGoogleLogin({
        onSuccess: async (codeResponse) => {
            const response = await fetch(urlGoogleOAuth, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ code: codeResponse.code })
            })
            const data = await response.json();
            if (response.ok) {
                localStorage.setItem("access_token", data.access_token);
                navigate("/home");
                toast.success(data.status);
                transferData(data.DATA_TRNASFER_JWT_TOKEN);
            } else {
                toast.error("Something worng!");
            }
        },
        onError: () => {
            toast.error("Login faile with google!");
        },
        flow: "auth-code"
    });


    const handleOnchange = (e) => {
        setloginForm({ ...loginForm, [e.target.name]: e.target.value })
    }
    const handleInstaClick = () => {
        settoastMessage("You click insta.");
        notify();
    }
    const endpointLogin = `/register/login`;
    const urlLogin = `${host}${endpointLogin}`;
    const handleLogin = async (e) => {
        e.preventDefault();
        setprogress(50);
        try {
            const response = await fetch(urlLogin, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email: loginForm.email, password: loginForm.password })
            })
            if (response.status === 302) {
                navigate("/home");
                toast.success("Login Successful.");
                setprogress(100);
            } else {
                toast.info("Something wrong!");
                setprogress(100);
            }
        } catch (error) {
            console.log(error);
            toast.error("Server problem. Try After some time.");
        }

    }
    const handleGoogleLogin = (e) => {
        e.preventDefault();
        login();
    }
    return (
        <div className="container togo-container">
            <div className="row w-100 justify-content-center">

                <div className="col-lg-6 col-md-8 fb-text-column">
                    <h1 className="mx-auto mx-lg-0 display-1 gradient-text-color">Together</h1>
                    <p className="mx-auto mx-lg-0">Connect with friends and the world around you on Together.</p>
                </div>

                <div className="col-lg-4 col-md-8 fb-form-column">
                    <div className="fb-form-card">
                        <form action="#" method="POST" onSubmit={handleLogin}>
                            <div className="mb-3">
                                <input name="email" value={loginForm.email} onChange={handleOnchange} type="email" className="form-control" placeholder="Email address or phone number" required autoComplete="on" />
                            </div>
                            <div className="mb-3">
                                <input name="password" value={loginForm.password} onChange={handleOnchange} type="password" className="form-control" placeholder="Password" required autoComplete="on" />
                            </div>
                            <button type="submit" className="fb-btn-login text-decoration-none">Login</button>
                        </form>
                        <Link to={`/forgot-password`} className="fb-forgot-link">Forgot password?</Link>
                        <div className="fb-separator mb-4"></div>

                        <Link to="/create-account" className="fb-btn-create m-2">Create new account</Link>
                    </div>

                    <div className="container mt-4 mb-3">
                        <div className="row">
                            <div className="col-4 ps-2 pt-2 pb-2">
                                <div className="d-flex justify-content-start">
                                    <i onClick={handleGoogleLogin} className="fa-brands fa-google fa-2x fab-pointer"></i>
                                </div>
                            </div>
                            <div className="col-4 cursor-pointer p-2">
                                <div className="d-flex justify-content-center">
                                    <i className="fa-brands fa-facebook fa-2x fab-pointer"></i>
                                </div>

                            </div>
                            <div className="col-4 cursor-pointer pe-2 pt-2 pb-2">
                                <div className="d-flex justify-content-end">
                                    <i onClick={handleInstaClick} className="fa-brands fa-instagram fa-2x fab-pointer"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="fb-create-page-link text-center">
                        <Link to="/craete-page" className="text-decoration-none fw-bold">Create a Page</Link> for a celebrity, band or business.
                    </div>
                </div>

            </div>
        </div>
    )
}

export default LoginSignup;