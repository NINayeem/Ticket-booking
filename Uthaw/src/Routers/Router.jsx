import { createBrowserRouter } from "react-router";
import Layout from "../layout/Layout";
import Home from "../Pages/Home/Home";
import Bike from "../Components/Bike";
import Booking from "../Components/Shaird/Booking";
import Car from "../Components/Shaird/Car";
import Footer from "../Components/Footer";


export const Routers = createBrowserRouter([
    {
        path:'/',
        element:<Layout></Layout>,
        children:[
           {
                path:'/',
                element:<Home/>,
            },
            {
                path:'bike',
                element:<Bike></Bike>,
            },
            {
                path:'booking',
                element:<Booking></Booking>,
            },
            {
                path:'car',
                element:<Car></Car>,
            },
       
            
            
        ]

    }
])