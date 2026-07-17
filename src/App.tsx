import { Routes, Route } from "react-router-dom";

import CariList from "./features/cari/list/CariList";
import CariCard from "./features/cari/card/CariCard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<CariList />} />
      <Route path="/cari/new" element={<CariCard />} />
      <Route path="/cari/:id" element={<CariCard />} />
    </Routes>
  );
}

export default App;