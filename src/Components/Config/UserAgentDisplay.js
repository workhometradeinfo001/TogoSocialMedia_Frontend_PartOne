import React, { useContext, useEffect } from 'react'
import TogoContext from '../../Context/TogoContext';

const UserAgentDisplay = () => {

    const context = useContext(TogoContext);
    const { setuserAgent } = context;

    useEffect(() => {
        // 2. This code runs only once after the component mounts
        // Check if the navigator object is available (always true in a browser environment)
        if (typeof window.navigator !== "undefined") {
            const uaString = window.navigator.userAgent;
            setuserAgent(uaString);
            // Optional: Log it for debugging
            console.log("Client User-Agent:", uaString);
        }

    }); // The empty dependency array [] ensures this runs only on mount

    return (
        <>
        </>
    )
}

export default UserAgentDisplay
