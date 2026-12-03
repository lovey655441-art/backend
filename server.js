const connectDB = require("./db.js")
const Express = require("express");
const cors = require("cors");
const sql = require("mssql/msnodesqlv8.js")
const app = Express();
const PORT = 5000;
app.use(cors());
const poolPromise = connectDB();
app.use(Express.json());



app.post("/api/contacts", async(req,res)=>{
    try {
        const{name,number,email,message} = req.body;
    const pool = await poolPromise;

        await pool 
         .request()
       .input("Name", sql.VarChar(100), name)
      .input("number", sql.VarChar(100), number)
      .input("email", sql.VarChar(100),email)
      .input("message", sql.VarChar(100),message)
      .query(
        "INSERT INTO contactTable (Name, number,email,message) VALUES (@Name, @number, @email,@message)"
      );
        res.status(200).json({ success: true, message: "Data save sql" });
  } catch (err) {
    console.error("SQL Error:", err);
    res.status(500).json({ success: false, message: "Database error", error: err.message });
  }
});
app.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}`);
});

