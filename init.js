const mongoose = require("mongoose");
const chat = require("./module/chat.js");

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

let allChart = [
  {
    from: "anil Sase",
    to: "rahul pavar",
    msg: "Every New Day Giv new chance to change your self",
    create_at: new Date(),
  },
  {
    from: "Shubham ",
    to: "Jagdish",
    msg: "Collage la Kevha yenar Ahhe re Bhava",
    create_at: new Date(),
  },
  {
    from: "Jagdish Sonavane",
    to: "Ismai Sayyad",
    msg: "Bhai Aage Kase Karu Start ...",
    create_at: new Date(),
  },
  {
    from: "Ismail Sayyad",
    to: "Jagdish Sonavane",
    msg: "Aapne paython Kitna Kiya ...?",
    create_at: new Date(),
  },
];
chat
  .insertMany(allChart)
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });
