import { Outlet } from "react-router-dom";

function DashBoard(){
    return (
        <>
        <p>Nested Layouts : is a parent componet that provides a common layout for multiple child routes(another route inside 1 route) </p>
        <Outlet/>
        </>
    );

}

export default DashBoard;