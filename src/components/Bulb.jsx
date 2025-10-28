import { useState } from "react"

export function Bulb() {
    const [Bulb , setBulb] = useState(true)
    return(
        <>
        <div className={Bulb ? "offbulb" : "onbulb"}>This is bulb </div>
        <button className="toggle-button" onClick={()=> setBulb(!Bulb)} >Bulb is {Bulb ? "off Click to turn on" : "on"} </button>
        </>
    )
}
 