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

  // function addCard() {
  //   const invested = prompt("Enter invested amount:");
  //   const profit = prompt("Enter profit amount:");
  //   const loss = prompt("Enter loss amount:");

  //   if (!invested || !profit || !loss) return;

  //   const newCard = {
  //     id: Date.now(),
  //     invested: Number(invested),
  //     profit: Number(profit),
  //     loss: Number(loss),
  //     date: new Date().toLocaleDateString("en-IN"),
  //   };

  //   // ✅ Update Money correctly
  //   setMoney(prev => ({
  //     Total: prev.Total + newCard.profit - newCard.loss,
  //     Win: prev.Win + newCard.profit,
  //     Lose: prev.Lose + newCard.loss,
  //   }));

  //   // ✅ Add card
  //   setCards(prev => [newCard, ...prev]);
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
      Total: prev.Total - newCard.invested + newCard.profit,
      Win: prev.Win + newCard.profit,
      Lose: prev.Lose + newCard.loss,
    }));

    // ✅ Add card
    setCards(prev => [newCard, ...prev]);
  }

  function clearcard() {
    const sure = window.confirm("Are you sure?");
    if (!sure) return;
    // Reset Money state
    setMoney({
      Total: 0,
      Win: 0,
      Lose: 0,
    });

    // Clear cards
    setCards([]);
  }


  /* ================= UI ================= */
  return (
    <div className="min-h-screen w-full 
bg-linear-to-br from-[#0f0f0f] via-[#131212] to-black 
text-white overflow-auto">

      {/* NAVBAR */}
      <div className="w-full px-8 py-4 flex justify-between items-center 
backdrop-blur-md bg-white/5 border-b border-white/10">

        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full overflow-hidden ring-2 ring-blue-600">
            <img src={arx} alt="" className="h-full w-full object-cover" />
          </div>

          <h2 className="text-xl font-semibold tracking-wide">
            Alpha<span className="text-blue-600">Revenx</span>
          </h2>
        </div>

      </div>


      {/* TOP STATS */}
      <div className="w-full grid grid-cols-3 gap-4 px-6 mt-8">

        {/* TOTAL */}
        <div
          onClick={uptotal}
          className="cursor-pointer bg-white/5 border border-white/10 
    rounded-xl p-4 text-center hover:bg-white/10 transition"
        >
          <p className="text-sm text-gray-400">Total</p>
          <h2 className="text-2xl font-bold text-yellow-400">
            ₹ {Money.Total}
          </h2>
        </div>

        {/* WIN */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-400">Winning</p>
          <h2 className="text-2xl font-bold text-green-500">
            ₹ {Money.Win}
          </h2>
        </div>

        {/* LOSE */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-400">Loss</p>
          <h2 className="text-2xl font-bold text-red-500">
            ₹ {Money.Lose}
          </h2>
        </div>

      </div>


      {/* ADD CARD BUTTON */}
      <div className="flex justify-center gap-6 mt-8">

        <button
          onClick={addCard}
          className="px-8 py-3 rounded-xl font-semibold
    bg-linear-to-r from-yellow-500 to-orange-500
    text-black shadow-lg hover:scale-105 transition"
        >
          + Add Trade
        </button>

        <button
          onClick={clearcard}
          className="px-8 py-3 rounded-xl font-semibold
    bg-linear-to-r from-red-500 to-pink-500
    text-white shadow-lg hover:scale-105 transition"
        >
          Clear All
        </button>

      </div>


      {/* CARDS LIST */}
      <div className="mt-12 px-6 pb-10 max-w-2xl mx-auto">
        {cards.length === 0 && (
          <p className="text-center text-gray-500">
            No trades added yet 📉
          </p>
        )}

        <div className="flex flex-col gap-4">
          {cards.map(card => (
            <MoneyCard key={card.id} {...card} />
          ))}
        </div>
      </div>

    </div>
  );
};

export default App;

