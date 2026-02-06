const express = require('express');
const app = express();

const port = process.env.PORT || 3000;
app.use(express.json());
let people = [];
let balances = {};


// const MONGO_URI =
//   "mongodb+srv://taherali941:2JSERKGE@cluster0.xxxxx.mongodb.net/testdb?retryWrites=true&w=majority";

// // CONNECT DB
// async function startServer() {
//   try {
//     await mongoose.connect(MONGO_URI);
//     console.log("✅ MongoDB connected");

//     app.listen(PORT, () => {
//       console.log(`🚀 Server running on http://localhost:${PORT}`);
//     });
//   } catch (err) {
//     console.error("❌ MongoDB connection failed", err);
//   }
// }

startServer();
app.get('/api/v2/data',(req,res)=>{
    res.send("hello from the server")
})


app.post("/addperson", (req, res) => {
  const { name } = req.body;

  if (!people.includes(name)) {
    people.push(name);
    balances[name] = 0;
  }
console.log("API HIT addperson")
  res.json({ people, balances });
});


app.post("/addexpense", (req, res) => {
  const { paidBy, amount } = req.body;

  const share = amount / people.length;

  people.forEach(person => {
    if (person === paidBy) {
      balances[person] += amount - share;
    } else {
      balances[person] -= share;
    }
  });
console.log("API HIT addexpense")
  res.json({ balances });
});


app.get("/summary", (req, res) => {
res.set("Cache-Control", "no-store");
  let owes = [];
  let gets = [];

  for (let person in balances) {
    if (balances[person] < 0) {
      owes.push({ person, amount: -balances[person] });
    } else if (balances[person] > 0) {
      gets.push({ person, amount: balances[person] });
    }
  }

  let result = [];

  let i = 0, j = 0;
  while (i < owes.length && j < gets.length) {
    let min = Math.min(owes[i].amount, gets[j].amount);

    result.push({
      from: owes[i].person,
      to: gets[j].person,
      amount: min
    });

    owes[i].amount -= min;
    gets[j].amount -= min;

    if (owes[i].amount === 0) i++;
    if (gets[j].amount === 0) j++;
  }
console.log("API HIT summary")
  res.json(result);
});


app.listen(port,()=>{
    console.log(`app is running AT https://localhost:${port}`);
})