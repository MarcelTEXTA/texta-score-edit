import "./toolbar.css";
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import "../../styles/global.css"

export default function Toolbar() {
  return (
    <div className="toolbar">
      <DropdownMenu.Root>
      
        <DropdownMenu.Trigger className="menu-button">
          Actions
        </DropdownMenu.Trigger>

        <DropdownMenu.Portal>
          
          <DropdownMenu.Content className="menu-content" sideOffset={5}>
            
            <DropdownMenu.Item className="menu-item" onSelect={() => console.log('Open')}>
              Nouvelle partition
            </DropdownMenu.Item>
            <DropdownMenu.Item className="menu-item" onSelect={() => console.log('New')}>
              Ouvrir partition
            </DropdownMenu.Item>
            <DropdownMenu.Item className="menu-item">
              Enregistrer
            </DropdownMenu.Item>
            <DropdownMenu.Item className="menu-item">
              Enregistrer sous
            </DropdownMenu.Item>

            <DropdownMenu.Separator className="menu-separator" />

            <DropdownMenu.Sub>
              <DropdownMenu.SubTrigger className="menu-item">Importer</DropdownMenu.SubTrigger>
              <DropdownMenu.SubContent className="menu-content">
                <DropdownMenu.Item className="menu-item">Image</DropdownMenu.Item>
                <DropdownMenu.Item className="menu-item">Music XML</DropdownMenu.Item>
                <DropdownMenu.Item className="menu-item">Fichier audio</DropdownMenu.Item>
              </DropdownMenu.SubContent>
            </DropdownMenu.Sub>

            <DropdownMenu.Sub>
              <DropdownMenu.SubTrigger className="menu-item">Exporter</DropdownMenu.SubTrigger>
              <DropdownMenu.SubContent  className="menu-content">
                <DropdownMenu.Item className="menu-item">Image</DropdownMenu.Item>
                <DropdownMenu.Item className="menu-item">Music XML</DropdownMenu.Item>
                <DropdownMenu.Item className="menu-item">Fichier audio</DropdownMenu.Item>
                <DropdownMenu.Item className="menu-item">Fichier MIDI</DropdownMenu.Item>
                <DropdownMenu.Item className="menu-item">StudioX Project</DropdownMenu.Item>
              </DropdownMenu.SubContent>
            </DropdownMenu.Sub>

            <DropdownMenu.Separator className="menu-separator" />

            <DropdownMenu.Sub>
              <DropdownMenu.SubTrigger className="menu-item">Aide</DropdownMenu.SubTrigger>
              <DropdownMenu.SubContent  className="menu-content">
                <DropdownMenu.Item className="menu-item">Site officiel de l'application</DropdownMenu.Item>
                <DropdownMenu.Item className="menu-item">Documentations</DropdownMenu.Item>
                <DropdownMenu.Separator className="menu-separator" />
                <DropdownMenu.Item className="menu-item">À  propos du dévellopeur</DropdownMenu.Item>
                <DropdownMenu.Item className="menu-item">À propos de TEXTA score edit</DropdownMenu.Item>
              </DropdownMenu.SubContent>
            </DropdownMenu.Sub>

            <DropdownMenu.Separator className="menu-separator" />

            <DropdownMenu.Item className="menu-item danger">
              Paramètres
            </DropdownMenu.Item>

            <DropdownMenu.Arrow className="menu-arrow" />
            
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      
      </DropdownMenu.Root>
      <button className="toolbar-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 4h12l2 2v14H5V4z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8 4v6h8V4"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M8 14h8v6H8v-6z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      </button>
      <button className="toolbar-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 6h6l2 2h8v12H4V6z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M12 12v6M9 15h6"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      </button>
      <button className="toolbar-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M9 14l-4-4 4-4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M5 10h10a5 5 0 1 1 0 10h-2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      </button>
      <button className="toolbar-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M15 14l4-4-4-4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M19 10H9a5 5 0 1 0 0 10h2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      </button>
    </div>
  );
};