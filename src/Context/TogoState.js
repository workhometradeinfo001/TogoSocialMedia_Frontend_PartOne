
import { useEffect, useMemo, useRef, useState } from "react";
import TogoContext from "./TogoContext"
import MiddleNavbarState from "./TopMiddleNavbarContext/MiddleNavbarState";
const TogoState = (props) => {

  const regex_Fn = /^[\p{L}\p{M}]+([\s'-][\p{L}\p{M}]+)*$/u;
  const regex_Ln = /^[\p{L}\p{M}]+(?:[\s'-](?:dela|della|de|del|van|von|jr|sr)?[\s'-]*[\p{L}\p{M}]+)*$/u;
  const [userAgent, setuserAgent] = useState("Loading...");
  //cafdStatus = createAccountFormDataStatus
  const [cafdStatus, setcafdStatus] = useState({ fn: "false", ln: "false", email: "false", phNmbr: "false", pwd: "false" });
  const [formInputStatus, setformInputStatus] = useState("false");
  const [confLogout, setconfLogout] = useState(false);
  const [firstName, setfirstName] = useState("");
  const [lastName, setlastName] = useState("");
  const [password, setpassword] = useState("");
  const [email, setemail] = useState("");
  const [phoneNum, setphoneNum] = useState("");
  const [countryCode, setcountryCode] = useState("");
  const emailForUpdatePass = useRef("");
  const objCreateUser = useMemo(() => {
    return {
      firstName: firstName,
      lastName: lastName,
      phoneNumber: phoneNum,
      numCountryCode: countryCode,
      email: email,
      password: password
    }
  }, [firstName, lastName, phoneNum, countryCode, email, password]);
  const host = "http://localhost:8081";
  // const host = "https://togobasicauth-h8h7fwe5fxcubray.southeastasia-01.azurewebsites.net";
  const second_host = "http://localhost:8080";
  const dataTrns = "/mtmdt";
  const urlDataTrns = `${second_host}${dataTrns}`;
  const transferData = async (jwtToken) => {
    const response = await fetch(urlDataTrns, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${jwtToken}`
      },
      body: JSON.stringify({ email: objCreateUser.email })
    })
    console.log(response);
  }
  useEffect(() => {
    const values = Object.values(cafdStatus);
    const isValid = values.every(v => v === "true");
    setformInputStatus(isValid ? "true" : "false");
  }, [cafdStatus]);
  return (
    <TogoContext.Provider value={{ regex_Fn, regex_Ln, userAgent, setemail, setuserAgent, host, second_host, transferData, objCreateUser, setfirstName, setlastName, setpassword, setphoneNum, setcountryCode, confLogout, setconfLogout, setcafdStatus, formInputStatus, emailForUpdatePass }}>
      <MiddleNavbarState>
        {props.children}
      </MiddleNavbarState>
    </TogoContext.Provider>
  )
}

export default TogoState;