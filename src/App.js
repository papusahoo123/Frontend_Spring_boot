 


import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import Navbar from './layout/Navbar';
import Home from './pages/Home';
import AddUser from './users/AddUser';
import EditUser from './users/EditUser';
// import ViewUser from './users/ViewUser';
import ViewUser from './users/viewUser';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';

function App() {

  const [search, setSearch] = useState("");

  return (
    <div className="App">
      <Router>

        <Navbar search={search} setSearch={setSearch} />

        <Routes>
          <Route
            path="/"
            element={<Home search={search} />}
          />

          <Route path="/adduser" element={<AddUser />} />
          <Route path="/edituser/:id" element={<EditUser />} />
          <Route path="/viewuser/:id" element={<ViewUser />} />
        </Routes>

      </Router>
    </div>
  );
}

export default App;