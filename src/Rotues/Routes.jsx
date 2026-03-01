import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../component/Home/Home";
import Login from "../pages/Login/Login";
import Resister from "../pages/Resister/Resister";
import AddReview from "../pages/AddReview/AddReview";
import FoodDetails from "../pages/FoodDetails/FoodDetails";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import PrivateRoute from "../PrivateRoute/PrivateRoute";
import AllReviews from "../pages/AllReviews/AllReviews";
import MyReview from "../pages/MyReview/MyReview";

const router = createBrowserRouter([
    {
        path: '/',
        element:<MainLayout/>,
        errorElement:<ErrorPage/>,
        children:[
            {
                index: true,
                element:<Home/>,
                loader: () => fetch("https://assignment-10-server-project.vercel.app/foods"),
            },
            {
                path: '/allreviews',
                loader: ()=> fetch('https://assignment-10-server-project.vercel.app/allreviews'),
                element:<AllReviews/>,
            },
            //dynamic id 
            {
                path: '/addReview',
                element: <PrivateRoute><AddReview/></PrivateRoute>,
            },
            {
                path:'/addreview',
                element: <PrivateRoute><AddReview/></PrivateRoute>,
            },
            {
                path: '/myreviews',
                element:<PrivateRoute><MyReview/></PrivateRoute> ,
            },
           
            {
                path: '/login',
                element:<Login/>,
            },
            {
                path: '/resister',
                element:<Resister/>
            },
            //dynamic id and backend work
            {
                path: '/foodDetails/:id',
                loader: ({params}) => fetch(`https://assignment-10-server-project.vercel.app/foods/${params.id}`),
                element:<FoodDetails/>,
            }
        ]
    
    },
    
])

export default router;