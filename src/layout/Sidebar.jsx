export default function Sidebar() {
  return (
    <div className="bg-light border-end vh-100 p-3">
      <ul className="nav flex-column">
        <li className="nav-item">
          <span className="nav-link active fw-bold">
            Medicines
          </span>
        </li>
        <li className="nav-item">
          <span className="nav-link">
            Sales (Coming Soon)
          </span>
        </li>
      </ul>
    </div>
  );
}