import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./Pages/Home.jsx";
import Login from "./Pages/auth/Login.jsx";
import Signup from "./Pages/auth/Signup.jsx";
import Dashboard from "./Pages/Dashboard.jsx";
import TicketsPage from "./Pages/TicketsPage.jsx";
import ProtectedRoute from "./Components/ProtectedRoute.jsx";

function App() {

  const router = createBrowserRouter([
    {
      path:'/',
      element:<Home/>,
    },
    {
      path:'/auth/login',
      element:<Login/>
    },
    {
      path:'/auth/signup',
      element:<Signup/>
    },
    {
      path:'/dashboard',
      element:<ProtectedRoute><Dashboard/></ProtectedRoute>
    },
    {
      path:'/tickets',
      element:<TicketsPage/>
    }
    
  ])
  return <RouterProvider router={router} />;
}

export default App;
