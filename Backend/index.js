const express = require("express");
const connectDb = require("./Db");
const cors = require("cors")
const app = express();

app.use(express.json())
// app.use(cors())
app.use(
  cors({
    origin: "http://localhost:3001", // your frontend origin
    credentials: true,               // allow cookies to be sent
  })
);


connectDb()

app.get("/", (req, res) => {
    res.send("Hello World from Home")
})

app.use("/api/auth", require("./Routes/Authroute"));
// app.post("/login")
app.listen(3000, () => {
    console.log("Server is running on port 3000");
}); 