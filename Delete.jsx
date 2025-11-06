import axios from "axios";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Delete() {
  const Navigate = useNavigate();
  const loccation = useLocation();
  // whatever b is coming i have to change to the current object 
  const{b}= loccation.state || {};

  const [date, setdates] = useState(b?.date || "");

  const clickdelete = () => {
    axios
      .delete(`http://localhost:5000/api/delete/${date}`)
      .then(() => {
        alert("deleted successfully");
        Navigate("/");
      })
      .catch((err) => console.error(err));
  };

  return (
    <>
      <h2>Delete a Book</h2>
      <input
      value={date}
        type="text"
        placeholder="enter a date"
        onChange={(e) => setdates(e.target.value)}
      />

      <button className="del-btn" onClick={clickdelete}>
        Delete
      </button>
    </>
  );
}
