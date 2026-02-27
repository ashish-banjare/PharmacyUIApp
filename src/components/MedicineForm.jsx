import React, { useState } from "react";

export default function MedicineForm({ onAdd }) {
  const [form, setForm] = useState({
    fullName: "",
    notes: "",
    expiryDate: "",
    quantity: 0,
    price: 0,
    brand: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(form);
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3">
      <div className="row g-2">
        <div className="col-md-4">
          <input className="form-control" name="fullName" placeholder="Medicine Name" onChange={handleChange} required />
        </div>
        <div className="col-md-2">
          <input type="date" className="form-control" name="expiryDate" onChange={handleChange} required />
        </div>
        <div className="col-md-2">
          <input type="number" className="form-control" name="quantity" placeholder="Qty" onChange={handleChange} required />
        </div>
        <div className="col-md-2">
          <input type="number" step="0.01" className="form-control" name="price" placeholder="Price" onChange={handleChange} required />
        </div>
        <div className="col-md-2">
          <input className="form-control" name="brand" placeholder="Brand" onChange={handleChange} required />
        </div>
      </div>
      <button className="btn btn-primary mt-3">Add Medicine</button>
    </form>
  );
}