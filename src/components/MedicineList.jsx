import React from "react";

export default function MedicineList({ medicines }) {
  const getRowClass = (med) => {
    const today = new Date();
    const expiry = new Date(med.expiryDate);
    const daysLeft = (expiry - today) / (1000 * 60 * 60 * 24);

    if (daysLeft < 30) return "table-danger";

    if (med.quantity < 10) return "table-warning";

    return "";
  };

  return (
    <table className="table table-bordered mt-3">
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
        {medicines.map((med) => {
          <tr key={med.id} className={getRowClass(med)}>
            <td>{med.fullName}</td>
            <td>{new Date(med.expiryDate).toLocaleDateString()}</td>
            <td>{med.quantity}</td>
            <td>₹ {med.price.toFixed(2)}</td>
            <td>{med.brand}</td>
          </tr>;
        })}
      </tbody>
    </table>
  );
}
