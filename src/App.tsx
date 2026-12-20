import { useEffect, useState } from "react";
import "./styles/global.css";
import "./styles/layout.css";
import Sidebar from "./components/Sidebar/Sidebar";
import ScoreCanvas from "./components/Canvas/ScoreCanvas";
import Toolbar from "./components/Toolbar/Toolbar";
import { EditorProvider } from "./editor/EditorProvider";
import { useEditor } from "./editor/useEditor";
import { DURATION_IN_BEATS, MAX_MEASURES } from "./editor/model";

type WorkspaceTab = "keyboard" | "midi" | "text" | "decrypt" | "plugins";

const WORKSPACE_TABS: { id: WorkspaceTab; label: string }[] = [
  { id: "keyboard", label: "Clavier virtuel" },
  { id: "midi", label: "Éditeur MIDI" },
  { id: "text", label: "Éditeur de texte" },
  { id: "decrypt", label: "Décryptage" },
  { id: "plugins", label: "Plug-ins" },
];

function Workspace() {
  const { darkMode, undo, redo, score, updateScore } = useEditor();
  const [activeWorkspaceTab, setActiveWorkspaceTab] =
    useState<WorkspaceTab>("keyboard");
  const [decryptText, setDecryptText] = useState("");

  function addKeyboardNote(step: number) {
    updateScore((current) => {
      const beatsPerMeasure =
        (current.timeNumerator * 4) / current.timeDenominator;
      for (let measure = 0; measure < current.measureCount; measure++) {
        for (
          let beat = 0;
          beat + DURATION_IN_BEATS.quarter <= beatsPerMeasure;
          beat += DURATION_IN_BEATS.quarter
        ) {
          const overlaps = current.elements.some(
            (element) =>
              element.measure === measure &&
              beat < element.beat + DURATION_IN_BEATS[element.duration] &&
              element.beat < beat + DURATION_IN_BEATS.quarter,
          );
          if (overlaps) continue;
          return {
            ...current,
            elements: [
              ...current.elements,
              {
                id: crypto.randomUUID(),
                measure,
                beat,
                step,
                duration: "quarter" as const,
                rest: false,
              },
            ],
          };
        }
      }
      return current;
    });
  }

  function toggleMidiCell(row: number, column: number) {
    updateScore((current) => {
      const beatsPerMeasure =
        (current.timeNumerator * 4) / current.timeDenominator;
      const duration = beatsPerMeasure < 1 ? "eighth" : "quarter";
      const durationBeats = DURATION_IN_BEATS[duration];
      const slotsPerMeasure = Math.max(
        1,
        Math.floor(beatsPerMeasure / durationBeats),
      );
      const measure = Math.floor(column / slotsPerMeasure);
      if (measure >= MAX_MEASURES) return current;
      const beat = ((column % slotsPerMeasure) * durationBeats);
      const id = `midi-${row}-${column}`;
      const exists = current.elements.some((element) => element.id === id);
      return {
        ...current,
        measureCount: Math.max(current.measureCount, measure + 1),
        elements: exists
          ? current.elements.filter((element) => element.id !== id)
          : [
              ...current.elements,
              {
                id,
                measure,
                beat,
                step: 24 - row,
                duration,
                rest: false,
              },
            ],
      };
    });
  }

  function updateAnnotationText(text: string) {
    const lines = text.split("\n").slice(0, 100);
    updateScore((current) => ({
      ...current,
      symbols: lines
        .filter((line) => line.length > 0)
        .map((line, index) => ({ text: line.slice(0, 200), x: 80, y: 130 + index * 24 })),
    }));
  }

  return (
    <div className={darkMode ? "app-shell dark-theme" : "app-shell"}>
      <Toolbar />
      <main className="main">
        <Sidebar />
        <ScoreCanvas />
      </main>
      <section className="workspace-tabs" aria-label="Outils auxiliaires">
        <nav className="workspace-tab-list" aria-label="Outils de partition">
          {WORKSPACE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={
                activeWorkspaceTab === tab.id ? "workspace-tab active" : "workspace-tab"
              }
              aria-selected={activeWorkspaceTab === tab.id}
              role="tab"
              onClick={() => setActiveWorkspaceTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
        <div className="workspace-tab-content" role="tabpanel">
          {activeWorkspaceTab === "keyboard" && (
            <div className="virtual-keyboard">
              <span className="workspace-hint">Cliquez sur une touche pour ajouter une noire à la partition.</span>
              {Array.from({ length: 14 }, (_, key) => (
                <button
                  key={key}
                  type="button"
                  className={key % 7 === 1 || key % 7 === 4 ? "piano-key black-key" : "piano-key"}
                  onClick={() => addKeyboardNote(24 - key)}
                  aria-label={`Ajouter la note ${key + 1}`}
                >
                  {key % 7 === 0 ? `Do${Math.floor(key / 7) + 4}` : ""}
                </button>
              ))}
            </div>
          )}
          {activeWorkspaceTab === "midi" && (
            <div className="midi-grid-scroll" aria-label="Grille MIDI, 100 colonnes et 36 rangées">
              <div className="midi-grid">
                {Array.from({ length: 36 }, (_, row) =>
                  Array.from({ length: 100 }, (_, column) => {
                    const active = score.elements.some(
                      (element) => element.id === `midi-${row}-${column}`,
                    );
                    return (
                      <button
                        key={`${row}-${column}`}
                        type="button"
                        className={active ? "midi-cell active" : "midi-cell"}
                        aria-label={`Rangée ${row + 1}, colonne ${column + 1}`}
                        aria-pressed={active}
                        onClick={() => toggleMidiCell(row, column)}
                      />
                    );
                  }),
                )}
              </div>
            </div>
          )}
          {activeWorkspaceTab === "text" && (
            <label className="annotation-editor">
              Annotations (une ligne par texte)
              <textarea
                value={score.symbols.map((symbol) => symbol.text).join("\n")}
                onChange={(event) => updateAnnotationText(event.target.value)}
                placeholder="Saisir une annotation…"
              />
            </label>
          )}
          {activeWorkspaceTab === "decrypt" && (
            <div className="auxiliary-placeholder">
              <label>
                Texte à analyser
                <input
                  value={decryptText}
                  onChange={(event) => setDecryptText(event.target.value)}
                  placeholder="Saisir un texte ou une séquence de notes"
                />
              </label>
              <button
                type="button"
                onClick={() =>
                  window.alert(
                    decryptText.trim()
                      ? "L’analyse de conversion n’est pas encore implémentée dans le projet PyQt5 d’origine."
                      : "Saisissez un texte à analyser.",
                  )
                }
              >
                Analyser
              </button>
            </div>
          )}
          {activeWorkspaceTab === "plugins" && (
            <div className="auxiliary-placeholder">
              <span>Plug-in de démonstration disponible dans les ressources d’origine.</span>
              <button
                type="button"
                onClick={() => window.alert("Le plug-in fourni affiche uniquement un message de démonstration.")}
              >
                Exécuter le plug-in de démonstration
              </button>
            </div>
          )}
        </div>
      </section>
      <KeyboardShortcuts onUndo={undo} onRedo={redo} />
    </div>
  );
}

function KeyboardShortcuts({
  onUndo,
  onRedo,
}: {
  onUndo: () => void;
  onRedo: () => void;
}) {
  const { canUndo, canRedo } = useEditor();

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey)) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        ["INPUT", "SELECT", "TEXTAREA"].includes(target.tagName)
      ) {
        return;
      }

      if (event.key.toLowerCase() === "z") {
        event.preventDefault();
        if (event.shiftKey ? canRedo : canUndo) {
          (event.shiftKey ? onRedo : onUndo)();
        }
      } else if (event.key.toLowerCase() === "y" && canRedo) {
        event.preventDefault();
        onRedo();
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [canRedo, canUndo, onRedo, onUndo]);

  return null;
}

export default function App() {
  return (
    <EditorProvider>
      <Workspace />
    </EditorProvider>
  );
}
