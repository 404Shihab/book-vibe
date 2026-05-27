import MainLayout from "../layout/MainLayout";
import BookDetails from "../pages/bookDetails/BookDetails";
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
      },
      {
        path:"/bookDetails/:id",
        element:<BookDetails></BookDetails>,
        loader: ()=> fetch("/booksData.json"),
      }
    ],
    errorElement: <ErrorPage></ErrorPage>
  },

]);