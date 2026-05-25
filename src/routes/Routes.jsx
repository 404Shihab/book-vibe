import MainLayout from "../layout/MainLayout";
import Books from "../pages/books/Books";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Homepages from "../pages/homepage/Homepages";
import { createBrowserRouter} from "react-router";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children:[
      {
        index: true,
        element: <Homepages></Homepages>
      },
      {
        path:'/books',
        element: <Books></Books>
      }
    ],
    errorElement: <ErrorPage></ErrorPage>
  },

]);