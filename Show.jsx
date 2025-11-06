import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// start to put here usenavigate

export default function Show() {
  const [dates, setdates] = useState([]);
  const Navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/moneys")
      .then((res) => setdates(res.data))
      .catch((err) => console.error(err));
  }, []);

  const clickedit = (b) => {
    Navigate("/update", { state: { b } });
  };
  const clickdelte = (b) => {
    Navigate("/delete", { state: { b } });
  };
  return (
    <>
      <h2>Payment History</h2>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Payment</th>
            <th>name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {dates.map((b) => (
            <tr key={b.date}>
              <td>{b.date}</td>
              <td>{b.amount}</td>
              <td>{b.name}</td>
              <td>
                <button onClick={() => clickedit(b)}>edit</button>
                <button className="del" onClick={() => clickdelte(b)}>delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
