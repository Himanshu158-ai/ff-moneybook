import React from "react";

const MoneyCard = ({ invested, profit, loss }) => {
  const currentDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="w-90 bg-slate-900 text-white p-4 rounded-xl shadow-lg">
      
      {/* Date */}
      <p className="text-sm text-gray-400 mb-2">
        📅 {currentDate}
      </p>

      {/* Invested */}
      <div className="mb-3">
        <p className="text-xs text-gray-400">Invested</p>
        <p className="text-lg font-semibold">₹ {invested}</p>
      </div>

      {/* Profit / Loss */}
      <div className="flex justify-between">
        <div>
          <p className="text-xs text-gray-400">Profit</p>
          <p className="text-green-400 font-semibold">
            + ₹ {profit}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-400">Loss</p>
          <p className="text-red-400 font-semibold">
            - ₹ {loss}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MoneyCard;
