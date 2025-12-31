import React, { useEffect, useState } from "react";
import MoneyCard from "./components/Card";
import arx from "./assets/arx.png"

const App = () => {

  /* ================= MONEY STATE ================= */
  const [Money, setMoney] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("money")) || {
        Total: 0,
        Win: 0,
        Lose: 0,
      };
    } catch {
      return { Total: 0, Win: 0, Lose: 0 };
    }
  });

  useEffect(() => {
    localStorage.setItem("money", JSON.stringify(Money));
  }, [Money]);

  /* ================= CARDS STATE ================= */
  const [cards, setCards] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cards")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cards", JSON.stringify(cards));
  }, [cards]);

  /* ================= FUNCTIONS ================= */

  function uptotal() {
    const ttl = prompt("Enter total amount:");
    if (!ttl) return;

    setMoney(prev => ({
      ...prev,
      Total: Number(ttl),
    }));
  }

  // function addWin() {
  //   const amt = prompt("Enter winning amount:");
  //   if (!amt) return;
  //   setMoney(prev => ({
  //     ...prev,
  //     Win: prev.Win + Number(amt),
  //     Total: prev.Total + Number(amt),
  //   }));
  // }

  // function addLose() {
  //   const amt = prompt("Enter losing amount:");
  //   if (!amt) return;

  //   setMoney(prev => ({
  //     ...prev,
  //     Lose: prev.Lose + Number(amt),
  //     Total: prev.Total - Number(amt),
  //   }));
  // }

  function addCard() {
    const invested = prompt("Enter invested amount:");
    const profit = prompt("Enter profit amount:");
    const loss = prompt("Enter loss amount:");

    if (!invested || !profit || !loss) return;

    const newCard = {
      id: Date.now(),
      invested: Number(invested),
      profit: Number(profit),
      loss: Number(loss),
      date: new Date().toLocaleDateString("en-IN"),
    };

    // ✅ Update Money correctly
    setMoney(prev => ({
      Total: prev.Total + newCard.profit - newCard.loss,
      Win: prev.Win + newCard.profit,
      Lose: prev.Lose + newCard.loss,
    }));

    // ✅ Add card
    setCards(prev => [newCard, ...prev]);
  }
  function addCard() {
    const invested = prompt("Enter invested amount:");
    const profit = prompt("Enter profit amount:");
    const loss = prompt("Enter loss amount:");

    if (!invested || !profit || !loss) return;

    const newCard = {
      id: Date.now(),
      invested: Number(invested),
      profit: Number(profit),
      loss: Number(loss),
      date: new Date().toLocaleDateString("en-IN"),
    };

    // ✅ Update Money correctly
    setMoney(prev => ({
      Total: prev.Total - newCard.invested + newCard.profit,
      Win: prev.Win + newCard.profit,
      Lose: prev.Lose + newCard.loss,
    }));

    // ✅ Add card
    setCards(prev => [newCard, ...prev]);
  }


  /* ================= UI ================= */
  return (
    <div className="min-h-screen w-full bg-[#131212] text-white overflow-auto">

      {/* NAVBAR */}
      <div className="w-full p-6 flex justify-between items-center border-b border-gray-700">
        <div className="h-12 w-12 rounded-full overflow-hidden">
          <img src={arx} alt=""  className="h-full"/>
        </div>
        <h2 className="text-2xl font-bold">
          Alpha<span className="text-yellow-600">Revenx</span>
        </h2>
      </div>

      {/* TOP STATS */}
      <div className="w-full flex justify-around mt-6">

        <div className="text-center cursor-pointer" onClick={uptotal}>
          <h2 className="text-2xl">Total</h2>
          <p className="text-xl text-yellow-500">₹ {Money.Total}</p>
        </div>

        <div className="text-center cursor-pointer">
          <h2 className="text-2xl">Winning</h2>
          <p className="text-xl text-green-500">₹ {Money.Win}</p>
        </div>

        <div className="text-center cursor-pointer">
          <h2 className="text-2xl">Lose</h2>
          <p className="text-xl text-red-500">₹ {Money.Lose}</p>
        </div>

      </div>

      {/* ADD CARD BUTTON */}
      <button
        onClick={addCard}
        className="block mx-auto mt-6 bg-yellow-600 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500"
      >
        + Add Card
      </button>

      {/* CARDS LIST */}
      <div className="mt-10 p-5 flex flex-col items-center gap-4">
        {cards.length === 0 && (
          <p className="text-gray-400">No cards added yet</p>
        )}

        {cards.map(card => (
          <MoneyCard
            key={card.id}
            invested={card.invested}
            profit={card.profit}
            loss={card.loss}
            date={card.date}
          />
        ))}
      </div>
    </div>
  );
};

export default App;

