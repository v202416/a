import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

export default function Update() {
  const Navigate = useNavigate();
  const location = useLocation();
  const { b } = location.state || {};
  const [date, setdates] = useState(b?.date || "");
  const [amount, setpayment] = useState(b?.amount || "");
  const [name, setname] = useState(b?.name || "");

  const clickupdate = () => {
    axios
      .post(`http://localhost:5000/api/moneys/${date}`, { amount, name })
      .then(() => {
        alert("updated successfully");
        Navigate("/");
      })

      .catch((err) => console.error(err));
  };
  return (
    <>
      <h2>Update a list</h2>
      <input
        value={date}
        placeholder="enter a date"
        onChange={(e) => setdates(e.target.value)}
        type="text"
      />
      <input
        value={amount}
        placeholder="enter a Rs"
        onChange={(e) => setpayment(e.target.value)}
        type="text"
      />
      <input
        value={name}
        placeholder="enter a name"
        onChange={(e) => setname(e.target.value)}
        type="text"
      />
      <button onClick={clickupdate}>Update</button>
    </>
  );
}
