import { useEffect, useState } from "react";
import "./styles.css";

export default function App() {
  const [item, setitem] = useState("");
  const [list, setlist] = useState(() => {
    const StoredList = localStorage.getItem("MyShoppingList");
    return StoredList ? JSON.parse(StoredList) : [];
  });
  const total = list.length;
  const completed = list.filter((item) => item.completed === true).length;

  function addItem(e) {
    e.preventDefault();
    if (item.trim() === "") return;
    const newItem = { id: Date.now(), text: item, completed: false };

    setlist([...list, newItem]);
    setitem("");
  }
  function deleteItem(idToDelete) {
    const delitem = list.filter((buy) => buy.id !== idToDelete);
    setlist(delitem);
  }
  function clearAll() {
    setlist([]);
  }
  useEffect(() => {
    localStorage.setItem("MyShoppingList", JSON.stringify(list));
  }, [list]);
  function toggleItem(id) {
    setlist(
      list.map((buy) =>
        buy.id === id ? { ...buy, completed: !buy.completed } : buy
      )
    );
  }

  return (
    <div>
      <h1> Shopping Lists. </h1>

      {total > 0 && (
        <p>
          {completed} of {total} items completed
        </p>
      )}

      <form onSubmit={addItem}>
        <input
          placeholder="Type here..."
          value={item}
          onChange={(e) => setitem(e.target.value)}
        />

        <button type="submit"> Add to cart </button>
      </form>
      {total === 0 ? (
        <p>Your cart is empty </p>
      ) : (
        <ul>
          {list.map((buy) => (
            <li key={buy.id}>
              <span
                onClick={() => toggleItem(buy.id)}
                style={{
                  textDecoration: buy.completed ? "line-through" : "none",
                  cursor: "pointer",
                  flexGrow: 1,
                }}
              >
                {buy.text}
              </span>
              <button onClick={() => deleteItem(buy.id)}> X </button>
            </li>
          ))}
          <button onClick={clearAll}> Clear All </button>
        </ul>
      )}
    </div>
  );
}
