import { NavLink } from "react-router-dom";

const Header = () =>{
    return (
        <>
        <div className="Sign-in_up">
            <h1>header</h1>
            <NavLink to ="/">Home</NavLink>
            <br/>
            <NavLink to ="/contact">Contact</NavLink>
        </div>
        
        
        </>
    
    )
}


export default Header;