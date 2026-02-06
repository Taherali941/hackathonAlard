// import axios from 'axios';
// import './App.css';
// import { useEffect, useState } from 'react';

// function App() {
//  const [message , setMessage] = useState()

//  useEffect(()=>{
//   axios.get('/api/v2/data')
//   .then((response)=>{
//     setMessage(response.data)
//   })
//   .catch((error)=>{
//     console.log(error);
//   })
//  })
//   return (
//     <>
//       <h1>my app</h1>
//       <h1>{message}</h1>
//     </>
//   )
// }

// export default App

import './App.css';
import { useState } from "react";




function App() {
  const [name, setName] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [amount, setAmount] = useState("");
  const [summary, setSummary] = useState([]);

  const addPerson = async () => {
    await fetch("/addperson", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    });
    setName("");
  };

  const addExpense = async () => {
    await fetch("/addexpense", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paidBy, amount: Number(amount) })
    });
    setPaidBy("");
    setAmount("");
  };

  const getSummary = async () => {
    const res = await fetch("/summary");
    const data = await res.json();
    setSummary(data);
  };

  
  return (
    <div className="app">
      <h1>💸 Expense Tracker</h1>
      
      <div className="card">
        {/* Add Person */}
      <h2>Add Person</h2>
      <input value={name} 
      onChange={e => setName(e.target.value)} 
      />
      <button onClick={addPerson}>Add</button>
      </div>

      <div className="card">
        {/* Add Expense */}
        <h2>Add Expense</h2>
      <input placeholder="Paid By" value={paidBy}
        onChange={e => setPaidBy(e.target.value)} />
      <input placeholder="Amount" value={amount}
        onChange={e => setAmount(e.target.value)} />
      <button onClick={addExpense}>Add Expense</button>

      </div>

      <div className="card">
        {/* Summary */}
      <h2>Summary</h2>
      <button onClick={getSummary}>Show Summary</button>
      <ul>
        {summary.map((s, i) => (
          <li key={i}>
            {s.from} owes {s.to} ₹{s.amount}
          </li>
        ))}
      </ul>
      </div>
    </div>
    
  );
}

export default App;
