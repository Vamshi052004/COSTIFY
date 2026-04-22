import Layout from "../components/Layout";
import { useState } from "react";
import { evaluate } from "mathjs";

function Budget() {

  const [budget, setBudget] = useState("");
  const [result, setResult] = useState("");

  const calculate = () => {
    let enteredBudget;

    try {
      enteredBudget = evaluate(budget);
    } catch {
      alert("Invalid Calculation");
      return;
    }

    const cart =
      JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;

    cart.forEach(c => {
      total += Number(c.price);
    });

    setResult(enteredBudget - total);
  };

  return (
    <Layout>

      <div className="flex justify-center">

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-2xl w-96 text-center">

          <h2 className="text-2xl font-bold mb-5">
            Budget Calculator
          </h2>

          <input
            placeholder="Enter Budget (2*200)"
            onChange={(e) => setBudget(e.target.value)}
            className="w-full p-3 rounded bg-white/20 border border-white/30"
          />

          <button
            onClick={calculate}
            className="w-full mt-4 py-3 rounded bg-gradient-to-r from-blue-500 to-purple-600">
            Calculate
          </button>

          <h3 className="mt-6 font-bold text-pink-300">
            Remaining = ₹{result}
          </h3>

        </div>

      </div>

    </Layout>
  );
}

export default Budget;