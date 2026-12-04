 const EventProps =() => {

    const HandleWelcome = (user) => {
        alert(`hey, ${user} `);
    };
    const HandleHover = (user) => {
    alert(`hey hover me `);
    };

    
    return(
        <>
        <WelcomUser onClick ={ () => HandleWelcome("vinod")}
        onMouseEnter = {HandleHover} />
        </>
    );
};

const WelcomUser =(props) => {
    const handleGreeting =() =>{
        console.log(`hey welcome `);
        props.onClick();
    }
    return(
        <>
        <button onClick={props.onClick}>Click</button>
        <button onMouseEnter={props.onMouseEnter}>Hover me</button>
        <button onClick={handleGreeting}>Greeting</button>
        </>
    )
}

export default EventProps;