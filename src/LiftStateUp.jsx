import {useState} from "react";

//parent
const LiftingState= () => {
    const [inputValue, setInputValue] = useState(""); //lifted by child
    return(
        <>
        <InputComp inputValue={inputValue} setInputValue = {setInputValue}/>
        <Display inputValue={inputValue}/>
        </>
    );

};


//child
const InputComp = ({inputValue,setInputValue}) =>{
    // const [inputValue, setInputValue] = useState("");
    return (
        <input type = "text" placeholder = "enter your name" 
        value = {inputValue}
        onChange ={(e) => setInputValue(e.target.value)}
        >

        </input>
    );
};


//other child
const Display = ({inputValue}) => {
    return (
        <p>The current input value is : {inputValue} </p>
    );
};
export default LiftingState;