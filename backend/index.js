/**
 * Created by Eero Saarinen (eero.saarinen@hotmail.fi)
 * Created under Creative Commons licence
 */

const express = require("express");
const app = express();
const fs = require("fs");
const bodyParser = require("body-parser");
const http = require("http");
const https = require("https");

app.get("/", function (req, res) {
    res.send("Hello World!");
});

app.get("/getRecipes", function (req, res) {
    fs.readFile("./assets/recipes.json", (err, data) => {
        if (err) throw err;
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.send(data);
    });
});

app.get("/findRecipes/:recipename", function(req, res) {
    let recipes = require("./assets/recipes.json");
    let found = [];
    recipes.map(recipe => {
        if (recipe.name.toLowerCase().indexOf(req.params.recipename.toLowerCase()) !== -1) {
            found.push(recipe);
        }
    });
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.send(found);
});

app.use(bodyParser.json());
app.use(function (req, res, next) {

    // Website you wish to allow to connect
    res.setHeader("Access-Control-Allow-Origin", "*");

    // Request methods you wish to allow
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS, PUT, PATCH, DELETE");

    // Request headers you wish to allow
    res.setHeader("Access-Control-Allow-Headers", "X-Requested-With,content-type");

    // Set to true if you need the website to include cookies in the requests sent
    // to the API (e.g. in case you use sessions)
    res.setHeader("Access-Control-Allow-Credentials", true);

    // Pass to next layer of middleware
    next();
});

app.post("/login", function (req, res) {
    if (req.body.password == "kuutti") {
        res.send("kuuttituutti");
    } else {
        res.sendStatus(401);
    }
});

app.post("/check_token", function (req, res) {
    console.log("tokenintsekkaus");
    if (req.body.token == "kuuttituutti") {
        res.sendStatus(200);
    } else {
        res.sendStatus(401);
    }
});

app.post("/putRecipe", function (req, res) {
    let recipes = require("./assets/recipes.json");
    recipes[recipes.length] = req.body;
    recipes.sort(compareNameAlphabethically);
    fs.writeFile("./assets/recipes.json", JSON.stringify(recipes), (err) => {
        if (err) throw err;
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.sendStatus(200);
    });
});

app.post("/editRecipe/:recipename", function (req, res) {
    let recipes = require("./assets/recipes.json");
    var recipetomodify = recipes.filter(function(item) {
        return item.name == req.params.recipename;
    });
    
    var index = recipes.indexOf(recipetomodify[0]);
    if(index === -1) {
        res.sendStatus(202);
    }
    else {
        recipes[index] = req.body;
        recipes.sort(compareNameAlphabethically);
        fs.writeFile("./assets/recipes.json", JSON.stringify(recipes), (err) => {
            if (err) throw err;
            res.setHeader("Access-Control-Allow-Origin", "*");
            res.sendStatus(200);
        });
    }
});

function compareNameAlphabethically(recipeA, recipeB) {
    if(recipeA.name < recipeB.name) {
        return -1;
    } else if (recipeA.name > recipeB.name) {
        return 1;
    } else {
        return 0;
    }
}

app.delete("/removeRecipe/:recipename", function (req, res) {
    let recipes = require("./assets/recipes.json");
    var recipetodelete = recipes.filter(function(item) {
        return item.name == req.params.recipename;
    });
    var index = recipes.indexOf(recipetodelete[0]);
    recipes.splice(index,1);
    fs.writeFile("./assets/recipes.json", JSON.stringify(recipes), (err) => {
        if (err) throw err;
        res.sendStatus(200);
    });
});

if (process.argv[2] == "http") {
    const httpServer = http.createServer(app);
    httpServer.listen(8081);
} else {
    const privatekey = fs.readFileSync("/etc/letsencrypt/live/reseptit.veerola.fi/privkey.pem", "utf8");
    const certificate = fs.readFileSync("/etc/letsencrypt/live/reseptit.veerola.fi/fullchain.pem", "utf8");
    const credentials = {key: privatekey, cert: certificate};

    const httpsServer = https.createServer(credentials, app);
    httpsServer.listen(8444);
}
