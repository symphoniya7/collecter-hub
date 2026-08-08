import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Marketplace from "./pages/Marketplace";
import Feed from "./pages/Feed";
import Collection from "./pages/Collection";

function App() {
  const [collection, setCollection] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("collection");
    if(saved) setCollection(JSON.parse(saved));
  }, []);
  useEffect(() => {
    localStorage.setItem("collection", JSON.stringify(collection));
  }, [collection]);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Marketplace collection={collection} setCollection={setCollection}/>} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/collection" element={<Collection collection={collection} setCollection={setCollection}/>} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;