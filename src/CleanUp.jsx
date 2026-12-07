import { useState, useEffect } from "react";


export const CleanUp =() => {
    const [count, setCount] = useState(0);

    useEffect(()=>{
            const timer = setInterval(() =>{
            setCount((prev) => prev + 1);
        },1000);

        return() => clearInterval(timer);



    },[]);

    return(
        <div>
            <div>
                <p>My subscribers</p>
                <div>
                    {count}
                </div>
                <h3> subscribers <br/>Realtime counter</h3>
            </div>
        </div>
    );
};