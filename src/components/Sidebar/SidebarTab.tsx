import "./sidebar.css";

type Props = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

export default function SidebarTab({ activeTab, setActiveTab }: Props) {
  return (
    <div className="sidebar-tab">
      <button
        type="button"
        onClick={() => setActiveTab("property")}
        className={activeTab === "property" ? "active" : ""}
      >
        S
      </button>

      <button
        type="button"
        onClick={() => setActiveTab("page")}
        className={activeTab === "page" ? "active" : ""}
      >
        P
      </button>
      <button
        type="button"
        onClick={() => setActiveTab("view")}
        className={activeTab === "view" ? "active" : ""}
      >
        V
      </button>
      <button
        type="button"
        onClick={() => setActiveTab("elements")}
        className={activeTab === "elements" ? "active" : ""}
      >
        E
      </button>
    </div>
  );
}