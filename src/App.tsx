import React, { useState } from "react";
import "./App.css";

function App() {
  const [clickedPoints, setClickedPoints] = useState<
    { x: number; y: number }[]
  >([]);

  const [deletedPoints, setDeletedPoints] = useState<
    { x: number; y: number }[]
  >([]);

  function getClickedPoints(e: React.MouseEvent) {
    const el = e.target as HTMLElement;
    if (
      el.nodeName === "BUTTON" ||
      el.nodeName === "SPAN" ||
      el.closest("a")
    )
      return;
    setClickedPoints((prev) => [...prev, { x: e.clientX, y: e.clientY }]);
  }

  function handleDelete() {
    if (clickedPoints.length === 0) return;
    const lastAdded = clickedPoints[clickedPoints.length - 1];
    setDeletedPoints((prev) => [...prev, lastAdded]);
    setClickedPoints((prev) => prev.slice(0, -1));
  }

  function handleAdd() {
    if (deletedPoints.length === 0) return;
    const lastDeleted = deletedPoints[deletedPoints.length - 1];
    if (lastDeleted == null) return;
    setClickedPoints((prev) => [...prev, lastDeleted]);
    setDeletedPoints((prev) => prev.slice(0, -1));
  }

  const canUndo = clickedPoints.length > 0;
  const canRedo = deletedPoints.length > 0;

  return (
    <main
      onClick={(e) => getClickedPoints(e)}
      className="bg-zinc-900 flex items-center flex-col relative justify-center gap-4 text-white min-h-dvh"
    >
      <div className="flex flex-col items-center gap-2">
        <span className="badge">Click anywhere to add points</span>
        <span className="text-zinc-300 tabular-nums">
          {clickedPoints.length}{" "}
          {clickedPoints.length === 1 ? "point" : "points"}
        </span>
      </div>
      <section className="flex gap-2">
        <button
          type="button"
          disabled={!canUndo}
          onClick={handleDelete}
          className="btn btn-error"
        >
          Undo
        </button>
        <button
          type="button"
          disabled={!canRedo}
          onClick={handleAdd}
          className="btn btn-success"
        >
          Redo
        </button>
      </section>

      {clickedPoints.length > 0 &&
        clickedPoints.map((points: { x: number; y: number }, index: number) => (
          <div
            key={index}
            style={{
              left: points.x - 10,
              top: points.y - 10,
              background: `hsl(${(index * 47) % 360} 70% 60%)`,
            }}
            className={`absolute animate-pulse rounded-full w-4 h-4`}
          >
            {}
          </div>
        ))}

      <p className="absolute bottom-6 text-sm text-zinc-500">
        <a
          href="https://github.com/ilkinsufi/react-click-undo"
          target="_blank"
          rel="noopener noreferrer"
          className="link link-hover text-zinc-400"
          onClick={(e) => e.stopPropagation()}
        >
          Source (GitHub)
        </a>
      </p>
    </main>
  );
}

export default App;
