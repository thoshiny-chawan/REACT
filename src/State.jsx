import {useState} from "react";

const State = () =>{
    // console.log(useState());

    const [count, setCount] = useState(0);
  
    const handleButtonClick = () => {
        setCount(() => count + 1);
    };

    return(
        <>
        <section className="main-div">
        <h1>{count}</h1>
        <button onClick = {handleButtonClick}>Increment</button>
        </section>
        <ChildComponent count ={count}/>
        </>
    );


};

function ChildComponent({count }){
    console.log(ChildComponent);

    return(
        <h2>child componet re render ={count} </h2>
    )
}
export default State;