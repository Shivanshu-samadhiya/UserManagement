import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import UserDetails from "./pages/UserDetails";
import CreateEditUser from "./pages/CreateEditUser";


function App() {
  return (
    <Router>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user/:id" element={<UserDetails />} />
          <Route path="/create" element={<CreateEditUser />} />
          <Route path="/edit/:id" element={<CreateEditUser />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;