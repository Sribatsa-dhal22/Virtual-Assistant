import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
    let [input,setInput] = useState("")
    let navigate=useNavigate()
    function handlejoin(){
        navigate(`/room/${input}`)
    }
    return (
        <div className="home">
            <input type="text"  placeholder="enter room id.." onChange={(e)=>setInput(e.target.value)} value={input}/>
            <button onClick={handlejoin}>join</button>
        </div>
    )
}

export default Home

