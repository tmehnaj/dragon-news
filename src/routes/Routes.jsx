import { createBrowserRouter } from "react-router";
import HomePageLayout from "../layouts/HomePageLayout";
import Home from "../pages/Home";
import CategoryNews from "../pages/CategoryNews";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import NewsDetails from "../pages/NewsDetails";
import PrivateRoutes from "./PrivateRoutes";
import Loader from "../components/Loader";

export const router =  createBrowserRouter([
    {
        path: "/",
        element: <HomePageLayout></HomePageLayout>,
        children: [
            {
                path: "",
                element: <Home></Home>
            },
            {
                path: "/category/:id",
                element: <CategoryNews></CategoryNews>,
                loader: ()=>fetch("/news.json"),
                hydrateFallbackElement: <Loader></Loader>
            },
            {

            }
        ]
    },
    {
        path: "auth",
        element: <AuthLayout></AuthLayout>,
        children:[
            {
                path: "/auth/login",
                element: <Login></Login>
            },
            {
                path: "/auth/register",
                element: <Register></Register>
            }
        ]
    },
    {
        path: "/news-details/:id",
        element: <PrivateRoutes>
            <NewsDetails></NewsDetails>
        </PrivateRoutes>,
        loader: ()=>fetch("/news.json"),
        hydrateFallbackElement: <Loader></Loader>
    },
    {
        path: "*",
        element: <div>error</div>
    }
])