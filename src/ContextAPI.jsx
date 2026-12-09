
import{createContext} from "react";

//1 step create contextcomponent
export const BioContext = createContext();


//2 step .. cretate provider which provide conext value to child
export const BioProvider =({children})  =>{
    const myName = "vinod";

    return <BioContext.Provider value={myName}>{children}</BioContext.Provider>;
};