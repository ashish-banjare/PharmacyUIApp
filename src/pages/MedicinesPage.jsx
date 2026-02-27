import { useEffect, useState } from "react";
import { getMedicines, addMedicine } from "../services/api";

export default function MedicinesPage() {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    expiryDate: "",
    quantity: 0,
    price: 0,
    brand: ""
  });

  useEffect(() => {
    const load = async () => {
      const data = await getMedicines(search);
      setMedicines(data);
    };
    load();
  }, [search]);

  const handleAdd = async (e) => {
    e.preventDefault();
    await addMedicine(form);
    const updated = await getMedicines();
    setMedicines(updated);
  };

  const getRowClass = (med) => {
    const daysLeft =
      (new Date(med.expiryDate) - new Date()) /
      (1000 * 60 * 60 * 24);

    if (daysLeft < 30) return "table-danger";
    if (med.quantity < 10) return "table-warning";
    return "";
  };

  return (
    <>
      <h4 className="mb-3">Medicine Inventory</h4>

      <input
        className="form-control mb-3"
        placeholder="Search medicine..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Add Form */}
      <form onSubmit={handleAdd} className="card p-3 mb-3">
        <div className="row g-2">
          <div className="col-md-3">
            <input className="form-control"
              placeholder="Name"
              onChange={(e)=>setForm({...form, fullName:e.target.value})}
              required />
          </div>
          <div className="col-md-2">
            <input type="date" className="form-control"
              onChange={(e)=>setForm({...form, expiryDate:e.target.value})}
              required />
          </div>
          <div className="col-md-2">
            <input type="number" className="form-control"
              placeholder="Qty"
              onChange={(e)=>setForm({...form, quantity:e.target.value})}
              required />
          </div>
          <div className="col-md-2">
            <input type="number" step="0.01"
              className="form-control"
              placeholder="Price"
              onChange={(e)=>setForm({...form, price:e.target.value})}
              required />
          </div>
          <div className="col-md-2">
            <input className="form-control"
              placeholder="Brand"
              onChange={(e)=>setForm({...form, brand:e.target.value})}
              required />
          </div>
          <div className="col-md-1">
            <button className="btn btn-success w-100">
              Add
            </button>
          </div>
        </div>
      </form>

      {/* Grid */}
      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Expiry</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Brand</th>
          </tr>
        </thead>
        <tbody>
          {medicines.map((m) => (
            <tr key={m.id} className={getRowClass(m)}>
              <td>{m.fullName}</td>
              <td>{new Date(m.expiryDate).toLocaleDateString()}</td>
              <td>{m.quantity}</td>
              <td>₹ {m.price?.toFixed(2)}</td>
              <td>{m.brand}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}