import React from "react";

const MoneyCard = ({ invested, profit, loss, date }) => {
  const net = profit - loss;
  const isProfit = net >= 0;

  return (
    <div className="
      w-full max-w-md
      bg-white/5 backdrop-blur-md
      border border-white/10
      rounded-xl p-4
      shadow-md hover:shadow-lg
      hover:scale-[1.01]
      transition-all duration-200
    ">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-2">
        <p className="text-xs text-gray-400">
          📅 {date}
        </p>

        <span className={`
          px-2 py-0.5 rounded-full text-xs font-medium
          ${isProfit
            ? "bg-green-500/20 text-green-400"
            : "bg-red-500/20 text-red-400"}
        `}>
          {isProfit ? "▲ Profit" : "▼ Loss"}
        </span>
      </div>

      {/* INVESTED */}
      <div className="mb-2">
        <p className="text-[10px] text-gray-400 uppercase tracking-wide">
          Invested
        </p>
        <p className="text-lg font-semibold">
          ₹ {invested}
        </p>
      </div>

      {/* PROFIT / LOSS */}
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-green-500/10 rounded-lg px-3 py-2">
          <p className="text-[10px] text-gray-400">Profit</p>
          <p className="text-green-400 text-sm font-semibold">
            + ₹ {profit}
          </p>
        </div>

        <div className="bg-red-500/10 rounded-lg px-3 py-2">
          <p className="text-[10px] text-gray-400">Loss</p>
          <p className="text-red-400 text-sm font-semibold">
            - ₹ {loss}
          </p>
        </div>
      </div>

      {/* NET */}
      <div className="mt-2 flex justify-between items-center">
        <p className="text-xs text-gray-400">Net</p>
        <p className={`text-sm font-bold 
          ${isProfit ? "text-green-400" : "text-red-400"}
        `}>
          {isProfit ? "+" : "-"} ₹ {Math.abs(net)}
        </p>
      </div>

    </div>
  );
};

export default MoneyCard;
