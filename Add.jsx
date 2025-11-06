import axios from "axios";
import { useState } from "react";

export default function Add() {
  const [date, setdate] = useState("");
  const [amount, setpayment] = useState("");
  const [name, setname] = useState("");

  const clickadd = () => {
     console.log("Clicked Add Button");
  console.log({ date, amount, name });
    axios
      .post("http://localhost:5000/api/moneys", { date, amount, name })
      .then(() => alert("succesfully added"))
      .catch((err) => console.error(err));
  };
  return (
    <>
      <h2>Add a list</h2>
      <input
        type="text"
        placeholder="enter a date"
        onChange={(e) => setdate(e.target.value)}
      />
      <input
        type="text"
        placeholder="enter a Rs"
        onChange={(e) => setpayment(e.target.value)}
      />
      <input
        type="text"
        placeholder="enter a name"
        onChange={(e) => setname(e.target.value)}
      />
      <button onClick={clickadd}>Add</button>
    </>
  );
}
