import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import App from "./App";
import Root from "./component/Root/Root";
import Home from "./component/Home/Home";
import Mobiles from "./component/Mobiles/Mobiles";
import Laptops from "./component/Laptops/Laptops";
import User from "./component/Users/Users";
import Users2 from "./component/Users2/Users2";
import UserDetails from "./component/UserDetails/UserDetails";
import Posts from "./component/Posts/Posts";
import PostDetails from "./component/Posts/PostDetails";
import NotFound from "./component/NotFound";

const userPromise = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json()
);

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "mobile", Component: Mobiles },
      { path: "laptop", Component: Laptops },
      {
        path: "users",
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        Component: User,
      },
      {
        path: "users/:userId",
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component: UserDetails,
      },
      {
        path: "users2",
        element: (
          <Suspense fallback={<span>Loading...</span>}>
            <Users2 userPromise={userPromise}></Users2>
          </Suspense>
        ),
      },
      {
        path: "posts",
        loader: () => fetch("https://jsonplaceholder.typicode.com/posts"),
        Component: Posts,
      },
      {
        path: "posts/:postId",
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component: PostDetails,
      },
     /*  {
        path: "*",
        //element: <h1>404 Pages</h1>,
        //element: <NotFound></NotFound>
        Component: NotFound,
      }, */
    ],
  },
  {
    path: "about",
    element: <div>About</div>,
  },
  {
    path: "blogs",
    element: <div>Blogs</div>,
  },
  {
    path: "app",
    //element: <App></App>,
    Component: App,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
