import React, { useEffect, useState } from "react";
import { useRef } from "react";

const Debounce = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [num, setNum] = useState(0);
    const lastCall = useRef(0);

    useEffect(() => {
        if (!searchTerm.trim()) return

        const timer = setTimeout(() => {
            console.log(searchTerm)
        }, 5000)

        return () => {
            clearTimeout(timer)
        }
    }, [searchTerm])


    const handleThrottle = (e) => {
        const now = Date.now();

        if (now - lastCall.current >= 1000) {
            lastCall.current = now;
            setNum((prev) => prev + 1)
        }
    }


    return <div>
        <input
            style={{ border: "1px solid black", borderRadius: "8px", padding: "4px 8px" }}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search..." />

        <div>
            <h1>{num}</h1>
            <br />
            <button onClick={handleThrottle} style={{ padding: "4px 8px", borderRadius: "8px", border: "1px solid black" }}>Click Me</button>
        </div>
    </div>
}

export default Debounce;