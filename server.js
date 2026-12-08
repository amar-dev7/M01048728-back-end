//Part 1: load Express and CORS and create the app
var express = require("express");
var cors = require("cors");
var path = require("path");
var app = express();

// connecting  to mongoDB atlas using details in config.env
require("dotenv").config({ path: "./config.env" });
const { MongoClient, ObjectId } = require("mongodb");
const uri = process.env.MONGODB_PREFIX + process.env.MONGODB_USERNAME + ":" +
    process.env.MONGODB_PASSWORD + process.env.MONGODB_URL;
const client = new MongoClient(uri);
const db = client.db("afterschool");

//allows the front end to call this server
app.use(cors());

//and let the server read JSON sent by the front end (needed for POST and PUT later)
app.use(express.json());


//Part 2: logger middleware, which prints every incoming request
app.use(function(request, response, next) {
    console.log("Incoming " + request.method + " request to " + request.url);
    next();
});

// this sends lesson images from the "images" folder
var publicPath = path.resolve(__dirname, "images");
app.use("/images", express.static(publicPath));

//in case the image file does not exist then it sends an error message
app.use("/images", function(request, response) {
    response.status(404).send("Image not found!");
});


// Part 3: GET /lessons sends all lessons from mongoDB lesson collection
app.get("/lessons", async function(request, response) {
    let collection = await db.collection("lessons");
    let results = await collection.find({}).toArray();
    response.send(results);
});

// POST /orders: saving new order to "orders" collection
//what an order contains?: name, phone no., lesson ID, spaces
app.post("/orders", async function(request, response){
    var body = request.body;
    let collection = await db.collection("orders");
    let result = await collection.insertOne(body);
    response.send(result);
});

// PUT /lessons/:_id: update any attributes of one lesson (e.g. its spaces after an order)
app.put("/lessons/:_id", async function(request, response) {
    var body = request.body;
    let collection = await db.collection("lessons");
    let tempid = request.params._id;
    const query = { _id: new ObjectId(tempid) };
    const updates = {$set: request.body};
    
    let result = await collection.updateOne(query, updates);
    response.send(result);
    console.log(result);
});

//Part 4: any request not handled above gets a 404
app.use(function(request, response) {
    response.status(404).send("Page not found.");
});

//starts the server: Render sets PORT
const port = process.env.PORT || 3000;
app.listen(port, function() {
    console.log("App started on port " + port);
});