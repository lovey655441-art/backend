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

// get api
try{
app.get("/api/contactUser",async(req,res)=>{
    const pool = await poolPromise;
    let result = await pool.request().query("select * from contactTable")

    res.status(200).json({success:true, data:result.recordset})
})
}catch(error){
    console.error("sql Error:",error)
    res.result(500).json({
        success:false,
        message:" database come data Error",
        error: error.message
    })
}
//put api
app.put("/api/contactUpdate/:id", async(req,res)=>{
try{
       const userId = req.params.id;     
  const { name, number,email,message } = req.body; 
    const pool = await poolPromise;
     await pool.request()
          .input("TableID", sql.Int, userId)
       .input("name", sql.VarChar(100), name)
      .input("number", sql.VarChar(100), number)
      .input("email", sql.VarChar(100),email)
      .input("message", sql.VarChar(100),message)
      .query(`
             UPDATE contactTable
         SET name=@name,
             number=@number,
             email=@email,
             message=@message
             WHERE TableID = @TableID
      `);
      res.json({
        message:"data update successfully"
      })
    }catch(error){
      console.log("put api error:",error)
      res.status(500).json({message:"update failed",error:error.message});
    }
});
//delete api
app.delete("/api/userDelete/:id", async(req,res)=>{
    try{
        const userId = req.params.id;     
    const pool = await poolPromise;
     await pool.request()
      .input("TableID", sql.Int, userId)
     .query(`
             Delete contactTable
             WHERE TableID = @TableID
        
      `);
      res.json("delete user successfully")
    }catch(err){
      console.log("delete api error:",err)
      res.status(500).json({message:"delete message faield",err:err.message})
    }
})
app.listen(PORT, () => {
  console.log(`http://localhost:5000/ ${PORT} runing port`);
})