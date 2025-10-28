import { useEffect, useState } from "react"

export function UseEffectUsage() {
    const[Message, setMessage] = useState("hello this is a message")
        useEffect(() => {
            setMessage("this is a new message")
        },[]) 
return(<>
            
        <h2>{Message}</h2>

    </>

)
}