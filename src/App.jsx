import { useState } from "react";
import "./App.css";
import "./Style.css";
import Onlytime from "./Conponent/Time";

function App() {
  let time = new Date();

  let onlyDate = time.toLocaleDateString();

  return (
    <div style={{ width: "50%", margin: "70px auto" }}>
      <div
        className="card p-5 shadow-lg text-center"
        style={{ backgroundColor: "#f0f8ff", borderRadius: "20px" }}
      >
        <h1 className="fw-bold text-primary mb-3"> Bharat Ka Time</h1>
        <p className="lead text-secondary mb-4">
          Ye sirf India ka time aur date dikhata hai
        </p>
        <hr className="my-4" />
        <Onlytime></Onlytime>
        <h4 className="text-dark">📅 Date : {onlyDate}</h4>
      </div>
    </div>
  );
}

export default App;
