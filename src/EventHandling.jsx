const EventHandling = () =>{

    function handleClick  (e) {
        // console.log(e);
        // console.log(e.target);
        // console.log(e.type);
        alert("Hey its onClick Event");
    };



    return(
        <div>
        <button onClick = {handleClick}>Click Me</button>
        <br />
        <button onClick = {() => handleClick(e)} >Click Me 2 </button>
        {/* // fat arrow will not pass synthetic if need we want to pass explecitily */}

        </div>
        
        

    );

};
export default EventHandling;