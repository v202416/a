// const express = require("express");
// const cors = require("cors");
// const mysql = require("mysql2");
// const bodyparser = require("body-parser");

// // now i m creating the object

// const app = express();

// // middleware for the backend and frontend
// app.use(cors());
// app.use(bodyparser.json());

// const db = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "root123",
//   database: "money",
// });

// // making the connections

// db.connect((err) => {
//   if (err) {
//     console.log("error is ", err);
//   } else {
//     console.log("db connected succesfully");
//   }
// });

// // showing all result

// app.get("/api/moneys", (req, res) => {
//   const sql = "select * from moneys";

//   db.query(sql, (err, results) => {
//     if (err) return res.status(500).json({ error: err });
//     res.json(results); // printing the results
//   });
// });

// // adding a payment
// app.post("/api/moneys", (req, res) => {
//   const { date, amount, name } = req.body;
//   // first of all i will fetch the data from frontend with req.body
//   if (!date || !amount || !name)
//     return res.status(400).json({ message: "not found" });

//   const sql = "insert into moneys(date,amount,name) values (?,?,?)";
//   db.query(sql, [date, amount, name], (err, results) => {
//     if (err) return res.status(500).json({ error: err });
//     return res.status(201).json({ message: "added successfully" });
//   });
// });

// // updating a payment
// app.post("/api/moneys/:date", (req, res) => {
//   const dateid = parseInt(req.params.date);
//   const { amount, name } = req.body;

//   const sql = "update moneys set name = ?,amount = ? where date = ?";
//   db.query(sql, [dateid, name, amount], (err, results) => {
//     if (err) return res.status(500).json({ message: "something wrong" });
//     if (results.affectedRows === 0)
//       return res.json({ message: "book not found" });

//     res.json({ message: "updated successfully" });
//   });
// });

// // deleting a payment
// app.delete("/api/delete/:date", (req, res) => {
//   const dateid = parseInt(req.params.date);
//   const sql = "delete from moneys where date = ?";
//   db.query(sql, [dateid], (err, results) => {
//     if (err) return res.status(500).json({ error: err });
//     if (results.affectedRows === 0)
//       return res.status(404).json({ message: "not found" });
//     res.json({ message: "deleted successfully " });
//   });
// });

// app.listen(5000, () => {
//   console.log("server is ruunnig");
// });


const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bodyparser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyparser.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root123",
  database: "money",
});

db.connect((err) => {
  if (err) console.log("error is ", err);
  else console.log("db connected successfully");
});

// Get all records
app.get("/api/moneys", (req, res) => {
  const sql = "SELECT * FROM moneys";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Add new record
app.post("/api/moneys", (req, res) => {
  const { date, amount, name } = req.body;
  if (!date || !amount || !name)
    return res.status(400).json({ message: "missing fields" });

  const sql = "INSERT INTO moneys(date, amount, name) VALUES (?,?,?)";
  db.query(sql, [date, amount, name], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: "added successfully" });
  });
});

// Update record
app.put("/api/moneys/:date", (req, res) => {
  const dateid = req.params.date;
  const { amount, name } = req.body;
  const sql = "UPDATE moneys SET name = ?, amount = ? WHERE date = ?";
  db.query(sql, [name, amount, dateid], (err, results) => {
    if (err) return res.status(500).json({ message: "something wrong", error: err });
    if (results.affectedRows === 0)
      return res.status(404).json({ message: "record not found" });
    res.json({ message: "updated successfully" });
  });
});

// Delete record
app.delete("/api/delete/:date", (req, res) => {
  const dateid = req.params.date;
  const sql = "DELETE FROM moneys WHERE date = ?";
  db.query(sql, [dateid], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.affectedRows === 0)
      return res.status(404).json({ message: "not found" });
    res.json({ message: "deleted successfully" });
  });
});

app.listen(5000, () => console.log("server is running on port 5000"));
