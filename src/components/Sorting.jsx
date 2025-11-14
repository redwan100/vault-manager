import React from "react";
import { useState } from "react";

const Sorting = ({ onHandleSort }) => {
  const [showSorting, setShowSorting] = useState(false);
  return (
    <div className="flex flex-wrap gap-2 relative">
      <button
        className="inline-flex items-center gap-2 rounded-2xl border border-neutral-800/80 bg-neutral-900/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-neutral-300 transition text-left hover:border-blue-500 text-left hover:text-white"
        onClick={() => setShowSorting((prev) => !prev)}
      >
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M3 4h18l-8 8v6l-4 4v-8z"
          ></path>
        </svg>
        Sort by
      </button>

      {showSorting && (
        <div className="flex flex-col absolute top-10 left-10 -translate-x-1/2 min-w-[3rem] w-full bg-neutral-800 rounded-md overflow-hidden z-50 border border-neutral-600">
          <button
            className="text-left hover:bg-neutral-950 transition-all duration-300 py-1 px-3 text-sm"
            onClick={() => {
              onHandleSort("username asc");
              setShowSorting(false);
            }}
          >
            Name (A-Z)
          </button>
          <button
            className="text-left hover:bg-neutral-950 transition-all duration-300 py-1 px-3 text-sm"
            onClick={() => {
              onHandleSort("username desc");
              setShowSorting(false);
            }}
          >
            Name (Z-A)
          </button>
          <button
            className="text-left hover:bg-neutral-950 transition-all duration-300 py-1 px-3 text-sm"
            onClick={() => {
              onHandleSort("username asc");
              setShowSorting(false);
            }}
          >
            Date (A-Z)
          </button>
          <button
            className="text-left hover:bg-neutral-950 transition-all duration-300 py-1 px-3 text-sm"
            onClick={() => {
              onHandleSort("username desc");
              setShowSorting(false);
            }}
          >
            Date (Z-A)
          </button>
        </div>
      )}
    </div>
  );
};

export default Sorting;
