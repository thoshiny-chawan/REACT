import Counts  from "./MemoCount";

import { useState } from "react";

export const ReactMemo =() => {
    const [count, setCount] = useState(0);

    return(
        <>
        <div className="p-4">
            <h1>{count}</h1>
            <button className="but bg-cyan-500 py-1  px-3" onClick={() => setCount((prev) => prev+1)}>
                Increment
            </button>
        </div>
        <Counts/>
        </>
    );
}