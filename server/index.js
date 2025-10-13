const express = require("express");
const port = 5738
//const appConfig = require("./config/config.js");
const app = express();
// const authRouting = require("./routes/auth.js");
// const port = appConfig.port;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use((req, res, next) => {

    res.setHeader('Content-Type', 'application/json');

    res.setHeader('Access-Control-Allow-Origin', '*');

    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');

    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    res.setHeader('Access-Control-Allow-Credentials', true);
    
    next();
});
//app.use("/auth/", authRouting);

app.listen(port, () => {
	console.log(`running ${port}`);
});
app.get("/", (req, res) => {
    res.send("port")
})