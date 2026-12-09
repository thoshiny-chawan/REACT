import { BioContext } from "./ContextAPI";
import { useContext } from "react";

export const ConHome = () =>{
    const myName = useContext(BioContext);
    
    return <h1>hiiii {myName}</h1>;
}
// export default ConHome;