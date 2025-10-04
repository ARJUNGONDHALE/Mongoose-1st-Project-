const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const chat = require("./module/chat.js");
const methodOverride = require("method-override");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true })); //post request Data acept
app.use(methodOverride("_method"));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/Whatsapp");
}
main()
  .then((res) => {
    console.log("Connection Sucssesful");
  })
  .catch((err) => {
    console.log("Error Is : " + err);
  });

//delete route
app.delete("/chat/:id", (req, res) => {
  let { id } = req.params;
  chat
    .findByIdAndDelete(id)
    .then((data) => {
      console.log(data);
    })
    .catch((err) => {
      console.log(err);
    });
  res.redirect("/chats");
});

//delete route request
app.get("/chat/:id/delete", async (req, res) => {
  let { id } = req.params;
  try {
    let chats = await chat.findById(id);
    res.render("delete.ejs", { chats });
  } catch (err) {
    console.log(err);
    res.status(500).send("Error finding chat");
  }
});

//Update route
app.patch("/chat/:id", (req, res) => {
  let { msg } = req.body;
  let { id } = req.params;
  chat
    .findByIdAndUpdate(id, { msg: msg }, { runValidators: true, new: true })
    .then((data) => {
      console.log(data);
    })
    .catch((err) => {
      console.log(err);
    });
  res.redirect("/chats");
});

//Edit Route
app.get("/chat/:id/edit", async (req, res) => {
  let { id } = req.params;
  try {
    let chats = await chat.findById(id);
    res.render("edit.ejs", { chats });
  } catch (err) {
    console.log(err);
    res.status(500).send("Error finding chat");
  }
});

///adding new usre using post metod
app.post("/chats", (req, res) => {
  let { from, to, msg } = req.body;
  let newChat = new chat({
    from: from,
    to: to,
    msg: msg,
    create_at: new Date(),
  });

  newChat
    .save()
    .then((data) => {
      console.log(data);
    })
    .catch((err) => {
      console.log(err);
    });

  res.redirect("/chats");
});

//new user route
app.get("/chat/new", (req, res) => {
  res.render("newchat.ejs");
});

//home route
app.get("/chats", async (req, res) => {
  let chats = await chat.find();
  res.render("index.ejs", { chats });
});

//Root Route
app.get("/", (req, res) => {
  res.render("home.ejs");
});

app.listen(8080, () => {
  console.log("App is Lisning 8080 Port ");
});
