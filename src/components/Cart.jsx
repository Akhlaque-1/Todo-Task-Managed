import React from "react";

export default function Cart() {
  return (
    <div className="container">
      <h2>🛒 Shopping Cart</h2>

      <p>Your selected items will appear here.</p>

      <ul>
        <li>
          Item 1 <button>Remove</button>
        </li>

        <li>
          Item 2 <button>Remove</button>
        </li>
      </ul>

      <h3>Total: $0</h3>
    </div>
  );
}