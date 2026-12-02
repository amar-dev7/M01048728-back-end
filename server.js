//Part 1: load Express and CORS and create the app
var express = require("express");
var cors = require("cors");
var app = express();

//allows the front end to call this server
app.use(cors());

//and let the server read JSON sent by the front end (needed for POST and PUT later)
app.use(express.json());


//Part 2: logger middleware, which prints every incoming request
app.use(function(request, response, next) {
    console.log("Incoming " + request.method + " request to " + request.url);
    next();
});

// Part 3: lessons (consists of categories- topics, locations, prices, space left, and image or you can say a thumbnail)
var lessons = [
    [
  { "topic": "Mathematics", "location": "Hendon", "price": 100, "space": 5, "image": "math.png" },
  { "topic": "English", "location": "Colindale", "price": 70, "space": 5, "image": "english.png" },
  { "topic": "History", "location": "Brent Cross", "price": 50, "space": 5, "image": "music.png" },
  { "topic": "Science", "location": "Golders Green", "price": 95, "space": 5, "image": "science.png" },
  { "topic": "Art", "location": "Mill Hill", "price": 70, "space": 5, "image": "art.png" },
  { "topic": "Coding", "location": "Edgware", "price": 120, "space": 5, "image": "coding.png" },
  { "topic": "Chess", "location": "Barnet", "price": 60, "space": 5, "image": "chess.png" },
  { "topic": "Drama", "location": "Finchley", "price": 85, "space": 5, "image": "drama.png" },
  { "topic": "French", "location": "Wembley", "price": 75, "space": 5, "image": "french.png" },
  { "topic": "Football", "location": "Camden", "price": 110, "space": 5, "image": "football.png" }
]
];
// GET /lessons: send all lessons as JSON
app.get("/lessons", function(request, response) {
    response.json(lessons);
});


//Part 4: any request not handled above gets a 404
app.use(function(request, response) {
    response.status(404).send("Page not found!");
});

//starts the server: Render sets PORT
const port = process.env.PORT || 3000;
app.listen(port, function() {
    console.log("App started on port " + port);
});