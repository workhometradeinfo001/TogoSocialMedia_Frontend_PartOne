import { useState } from 'react'
import MiddleNavbarContext from './MiddleNavbarContext'

const MiddleNavbarState = (props) => {

    const [activeProfRef, setactiveProfRef] = useState("");
    const host = `http://localhost:8080`;

    return (
        <MiddleNavbarContext.Provider value={{ activeProfRef, setactiveProfRef, host }}>
            {props.children}
        </MiddleNavbarContext.Provider>
    )
}

export default MiddleNavbarState
