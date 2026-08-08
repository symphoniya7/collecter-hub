import { useState, useEffect } from "react";
import EmptyState from "../components/EmptyState";
import ItemCard from "../components/ItemCard";

export default function Collection() {
  const [collection, setCollection] = useState([]);

  useEffect(() => {
    setCollection(JSON.parse(localStorage.getItem("collection")) || []);
  }, []);

  return (
    <div className="p-4">
      {collection.length === 0 ? <EmptyState /> : 
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {collection.map(item => <ItemCard key={item.id} item={item} />)}
        </div>
      }
    </div>
  );
}