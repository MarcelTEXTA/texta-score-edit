import "../sidebar.css"

export default function Page() {
  return (
    <div className="content-page">
      <div>
        <h3>Page</h3>
      </div>
      <select>
        <option>Portrait</option>
        <option>Paysage</option>
      </select>
      <select>
        <option>A4</option>
        <option>A3</option>
        <option>A5</option>
        <option>Personnalisée</option>
      </select>
    </div>
  );
}