import Footer from "./Footer";
import Header from "./header"
import { Outlet } from "react-router-dom";

const AppLayout = () =>{
    return <div>
        <Header />
        {/* helps parent route to render their child route */}
        <Outlet /> 
        <Footer />
    </div>
}

export default AppLayout;