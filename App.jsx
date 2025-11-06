// import logo from "./logo.svg";
// import "./App.css";
// import {BrowserRouter as Router, Route, Link, Routes } from "react-router-dom";
// import Show from "./components/Show";
// import Update from "./components/Update";
// import Delete from "./components/Delete";
// import Add from "./components/Add";

// function App() {
//   return (
//     <Router>
//       <div className="main-div">
//         <h1 className="main-heading"> Money Manager </h1>
//         <nav className="navbar">
//           <Link to="/" className="nav-link">
//             History of Expenses
//           </Link>
//           <Link to="/add" className="nav-link">
//             Add
//           </Link>
//           <Link to="/update" className="nav-link">
//             Update
//           </Link>
//           <Link to="/delete" className="nav-link">
//             Delete
//           </Link>
//         </nav>
//         <hr></hr>
//         <Routes>
//           <Route path="/" element={<Show />} />
//           <Route path="/add" element={<Add/>} />
//           <Route path="/update" element={<Update />} />
//           <Route path="/delete" element={<Delete />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;
import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Show from "./components/Show";
import Update from "./components/Update";
import Delete from "./components/Delete";
import Add from "./components/Add";

function App() {
  return (
    <Router>
      <div className="main-div">
        <h1 className="main-heading"> Money Manager </h1>
        <nav className="navbar">
          <Link to="/" className="nav-link">History of Expenses</Link>
          <Link to="/add" className="nav-link">Add</Link>
          <Link to="/update" className="nav-link">Update</Link>
          <Link to="/delete" className="nav-link">Delete</Link>
        </nav>
        <hr />
        <Routes>
          <Route path="/" element={<Show />} />
          <Route path="/add" element={<Add />} />
          <Route path="/update" element={<Update />} />
          <Route path="/delete" element={<Delete />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;