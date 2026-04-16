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
    if (
      (e.target as HTMLElement).nodeName === "BUTTON" ||
      (e.target as HTMLElement).nodeName === "SPAN"
    )
      return;
    setClickedPoints((prev) => [...prev, { x: e.clientX, y: e.clientY }]);
  }

  function handleDelete() {
    const lastAdded: any = clickedPoints[clickedPoints.length - 1];
    setDeletedPoints((prev) => [...prev, lastAdded]);
    setClickedPoints(clickedPoints.slice(0, -1));
  }

  function handleAdd() {
    const lastDeleted: any = deletedPoints.at(-1);
    if (lastDeleted == null) return;
    setClickedPoints([...clickedPoints, lastDeleted]);
    setDeletedPoints(deletedPoints.slice(0, -1));
  }

  return (
    <main
      onClick={(e) => getClickedPoints(e)}
      className="bg-zinc-900 flex items-center flex-col relative justify-center gap-4 text-white min-h-dvh"
    >
      <span className="badge">Ekranda random yerlərə klik et</span>
      <section className="flex gap-2">
        <button onClick={handleDelete} className="btn btn-error">
          Əvvəlki
        </button>
        <button onClick={handleAdd} className="btn btn-success">
          Sonrakı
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
    </main>
  );
}

export default App;
