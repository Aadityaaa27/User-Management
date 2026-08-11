import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CreateUser from "./pages/CreateUser";
import UserDetails from "./pages/UserDetails";
import EditUser from "./pages/EditUser";


const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/users/create"
          element={<CreateUser />}
        />

        <Route
          path="/users/:id"
          element={<UserDetails />}
        />

        <Route
          path="/users/:id/edit"
          element={<EditUser />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;