import { useEffect, useState } from 'react'

const useTabStatus = () => {

    const [visibilityState, setvisibilityState] = useState(()=>document.visibilityState);

    useEffect(() => {
        const handleVisibilityChange = () => {
            setvisibilityState(document.visibilityState);
        }
        document.addEventListener("visibilitychange", handleVisibilityChange);

        // Clean up the event listener when the component unmounts
        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, []); // Run effect only once on mount

    return visibilityState;
};

export default useTabStatus;


