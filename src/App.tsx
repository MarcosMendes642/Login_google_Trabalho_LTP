import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "./pages/home";
import { Apresentacao } from "./pages/Apresentacao";
import { Cadastro_page } from "./pages/cadastro";
import { useState } from "react";

function App() {
  const [user, setUser] = useState(null);
  return (
    <Router>
      <Routes>
        
        <Route path="/" element={<Home user={user} setUser={setUser} />} />
        <Route path="/apresentacao" element={<Apresentacao />} />
        <Route path="/cadastro" element={<Cadastro_page userLogado={user}/>} />
      </Routes>
    </Router>
  );
}

export default App;
