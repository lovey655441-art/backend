const Express = require ("express");

const app = Express();
const PORT = 5000;

app.post('/api/',(req,res)=>{
    console.log("may first api call");
    res.send("<h1>hello my first server start </h1>")

})

app.listen(PORT,()=>{
    console.log(`start background server http://localhost:${PORT}`)
})
