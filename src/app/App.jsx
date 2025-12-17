import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home.jsx";
import DeliverySplit from "../pages/DeliverySplit.jsx";
import SettleUp from "../pages/SettleUp.jsx";
import PickFood from "../pages/PickFood.jsx";
import SpendCheck from "../pages/SpendCheck.jsx";
import MedReminder from "../pages/MedReminder.jsx";
import Calendar from "../pages/Calendar.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/delivery" element={<DeliverySplit />} />
      <Route path="/settle" element={<SettleUp />} />
      <Route path="/pick" element={<PickFood />} />
      <Route path="/spend" element={<SpendCheck />} />
      <Route path="/med" element={<MedReminder />} />
      <Route path="/calendar" element={<Calendar />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
