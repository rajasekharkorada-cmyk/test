import express from "express";

const app = express();

const port = 4000;

app.get("/", async(req, res) => {
    res.json({name : "raja"})
})

app.listen(port, async() => {
    console.log(`server running at ${port}`);
})