require ("dotenv").config();

const sql = require("mssql/msnodesqlv8");
const confing = {
        server: process.env.DB_SERVER,
        database:process.env.DB_DATABASE,
        driver:process.env.DB_DRIVER,
        options:{
          trustedConnection: true,
             trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE === 'true'
        }

};
const connectDB = async () => {
try{
     const pool = await new sql.ConnectionPool(confing).connect();
        console.log("Database connected successfully");
        return pool;
}catch(error){
    console.error("Error connection to the database:", error);
    throw error;
}
}

module.exports=connectDB
