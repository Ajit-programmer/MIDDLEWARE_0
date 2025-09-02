const express = require("express");
const app = express();




app.use("/random" , (req,res,next) => {
    console.log("i am ranmon form use");
    next();
});


app.get("/", (req, res) => {
    res.send("Hi, I am root.");
});

app.get("/random", (req, res) => {
    res.send("this is a random page");
});



// API use
app.use("/api" , (req,res,next) => {
    let {token} = req.query;
    if(token === "giveaccess"){
        next();
    }
    res.send("ACCESS DENIED");
})
app.get("/api" , (req,res) => {
    res.send("data");
})


// Logger Morgan
// app.use((req, res, next) => {
//     req.time = new Date(Date.now());
//     console.log( req.method, req.hostname , req.time);
//     console.log("Hi, I am middleware");
//     next();  // continue to routes
// });

//404 page
app.use((req,res,next) => {
    res.status(404).send("Page not found");
    console.log("Page Not Found");
    next();
})

app.listen(8080, () => {
    console.log("server listening to port 8080");
});
