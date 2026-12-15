import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Entrenamientos from "./pages/Entrenamientos";
import DetalleEntrenamiento from "./pages/DetalleEntrenamiento";
import MiPlan from "./pages/MiPlan";
import NoEncontrada from "./pages/NoEncontrada";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Entrenamientos />} />
        <Route path="/entrenamiento/:id" element={<DetalleEntrenamiento />} />
        <Route path="/mi-plan" element={<MiPlan />} />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>
    </>
  );
}

export default App;
