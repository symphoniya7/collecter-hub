import { useState } from "react";
import ItemCard from "../components/ItemCard";
import { mockItems } from "../data/mockItems";

export default function Marketplace() {
  const [items, setItems] = useState(mockItems);
  const [search, setSearch] = useState("");

  const addToCollection = (item) => {
    const collection = JSON.parse(localStorage.getItem("collection")) || [];
    if (!collection.find(i => i.id === item.id)) {
      localStorage.setItem("collection", JSON.stringify([...collection, item]));
      alert(`${item.name} added to collection!`);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    const filtered = mockItems.filter(item => 
      item.name.toLowerCase().includes(value.toLowerCase())
    );
    setItems(filtered);
  };

  return (
    <div className="p-4">
      {/* Search bar */}
      <input 
        type="text"
        placeholder="Search items..."
        value={search}
        onChange={handleSearch}
        className="w-full p-2 mb-4 rounded border dark:bg-gray-800 dark:border-gray-700 dark:text-white"
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {items.map(item => (
          <ItemCard key={item.id} item={item} onAdd={addToCollection} />
        ))}
      </div>
    </div>
  );
}