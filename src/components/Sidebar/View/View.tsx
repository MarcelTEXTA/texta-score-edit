import "../sidebar.css"

export default function View() {
  return (
    <div className="content-page">
      <div>
        <h3>Affichage</h3>
      </div>

      <div className="check">
        <input type="checkbox" name="dark-mode"/>
        <label htmlFor="dark-mode">Mode sombre</label>
      </div>
    </div>
  );
}