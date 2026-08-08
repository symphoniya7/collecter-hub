export default function ItemCard({ item, onAdd, inCollection }) {
  return (
    <div className="border rounded-xl p-3 shadow-sm">
      <img src={item.image || "https://placehold.co/300?text=No+Image"} alt={item.title} className="w-full h-40 object-cover rounded"/>
      <h3 className="font-bold mt-2">{item.title}</h3>
      <p className="text-sm">{item.category} - ₹{item.price}</p>
      <button 
        onClick={() => onAdd(item)}
        disabled={inCollection}
        className="mt-2 bg-blue-600 text-white px-3 py-1 rounded disabled:bg-gray-400">
        {inCollection? "Added" : "Add to Collection"}
      </button>
    </div>
  )
}