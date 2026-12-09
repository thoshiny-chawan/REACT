// //React Router is a library used to navigate between different pages or components 
// // in a react application without reloading the entire page
import {createBrowserRouter,createRoutesFromElements,Route, RouterProvider} from "react-router-dom";
import Contact from "./Contact";
import Home from "./pages/Home";

 
// const RouterApp = () =>{
//     const router = createBrowserRouter([
//         {
//             path:"/contact",
//             element:<Contact />,
//         },
//     ]);
//     return <RouterProvider router ={router} />;
//  };export default RouterApp;
 
const RouterApp = () =>{
 const router = createBrowserRouter(
      createRoutesFromElements(
        <Route>
   
          <Route path="/home" element = {<Home />} />
          <Route path="/contact" element = {<Contact />} />
        </Route>  

      )
    )
   

    return <RouterProvider router ={router} />;
 };
 export default RouterApp;