import logo from './logo.svg';
import './App.css';
import UsersPage from "./pages/UsersPage.jsx";
import UserDetails from "./pages/UserDetails.jsx";
import { Routes, Route } from "react-router-dom";

function App() {
      return (
    <Routes>
      <Route path="/" element={<UsersPage />} />
      <Route path="/users/:id" element={<UserDetails />} />
    </Routes>
  );
}

export default App;
