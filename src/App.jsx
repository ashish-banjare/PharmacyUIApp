import Header from "./layout/Header";
import Sidebar from "./layout/Sidebar";
import Footer from "./layout/Footer";
import MedicinesPage from "./pages/MedicinesPage";

export default function App() {
  return (
    <div className="d-flex flex-column vh-100">
      <Header />

      <div className="d-flex flex-grow-1">
        <div style={{ width: "220px" }}>
          <Sidebar />
        </div>

        <div className="flex-grow-1 p-4 overflow-auto">
          <MedicinesPage />
        </div>
      </div>

      <Footer />
    </div>
  );
}