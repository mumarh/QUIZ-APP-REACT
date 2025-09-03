import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import { ThemeProvider } from "./context/ThemeContext";

import Home from "./Pages/Home";
import About from "./pages/About";
import Contact from "./Pages/Contact";
import ErrorPage from "./pages/ErrorPage";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Form from "./Pages/Form";
import Loading from "./Pages/Loading";
import QuizApp from "./Pages/QuizApp";
import Course from "./Pages/Course";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <Home /> },
      { path: "about", element: <About /> },
      { path: "course", element: <Course/> },
      { path: "form", element: <Form/>},
      { path: "quizapp", element: <QuizApp/>},
      { path: "contact", element: <Contact /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "loading", element: <Loading /> },
    ],
  },
]);

function App() {
  return (
    <ThemeProvider>
        <RouterProvider router={router} fallbackElement={<Loading />} />
    </ThemeProvider>
  );
}

export default App;
