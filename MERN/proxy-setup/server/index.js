const express = require("express");
const cors = require('cors');
const app = express();

app.use(cors({
  origin:"http://localhost:5173",
  methods:["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders:["Content-Type", "Authorization"],
  credentials: true
}));
app.use(express.json());

app.get("/api/users", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Users fetched successfully",
    users: [
      { id: 1, name: "Sandeep" },
      { id: 2, name: "Rahul" },
    ],
  });
});

app.listen(5000, ()=>{
    console.log("Server is running on port:5000")
})