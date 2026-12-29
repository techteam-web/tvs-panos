import { useEffect, useRef, useState } from 'react';
import Marzipano from 'marzipano';
import { FACE_SIZE, HEIGHTS, LEVELS, PANOS, POINTS } from './panos';

const DEG = Math.PI / 180;

function createScene(viewer, pano) {
  const path = `/tiles/${pano.id}`;
  return viewer.createScene({
    source: Marzipano.ImageUrlSource.fromString(`${path}/{z}/{f}/{y}/{x}.jpg`, {
      cubeMapPreviewUrl: `${path}/preview.jpg`,
    }),
    geometry: new Marzipano.CubeGeometry(LEVELS),
    view: new Marzipano.RectilinearView(
      pano.view,
      Marzipano.RectilinearView.limit.traditional(FACE_SIZE, 100 * DEG, 120 * DEG),
    ),
    pinFirstLevel: true,
  });
}

function OptionButton({ selected, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`cursor-pointer whitespace-nowrap rounded-xl px-5 py-3 text-base font-semibold transition-colors md:px-7 md:text-lg ${
        selected ? 'bg-white text-black' : 'text-white hover:bg-white/15'
      }`}
    >
      {children}
    </button>
  );
}

export default function App() {
  const panoRef = useRef(null);
  const viewerRef = useRef(null);
  const scenesRef = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const viewer = new Marzipano.Viewer(panoRef.current, {
      controls: { mouseViewMode: 'drag' },
    });
    const autorotate = Marzipano.autorotate({ yawSpeed: 0.03, targetPitch: 0 });

    viewerRef.current = viewer;
    scenesRef.current = PANOS.map((pano) => createScene(viewer, pano));
    scenesRef.current[0].switchTo({ transitionDuration: 0 });
    viewer.startMovement(autorotate);
    viewer.setIdleMovement(3000, autorotate);

    return () => {
      viewer.destroy();
      viewerRef.current = null;
      scenesRef.current = [];
    };
  }, []);

  const current = PANOS[active];

  const selectPano = (meters, point) => {
    const index = PANOS.findIndex((pano) => pano.meters === meters && pano.point === point);
    if (index === active) return;
    // Keep looking in the same direction so the heights are easy to compare.
    const from = scenesRef.current[active].view();
    const next = scenesRef.current[index];
    next.view().setParameters({ yaw: from.yaw(), pitch: from.pitch(), fov: from.fov() });
    next.switchTo({ transitionDuration: 600 });
    setActive(index);
  };

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-black font-sans">
      <div ref={panoRef} className="absolute inset-0" />

      <img
        src="/Brainwing-logo.webp"
        alt="Brainwing"
        draggable={false}
        className="pointer-events-none absolute right-4 top-4 z-10 w-28 select-none md:right-8 md:top-6 md:w-40"
      />

      <nav
        aria-label="Select height"
        className="absolute right-4 top-1/2 -translate-y-1/2 flex-col z-10 flex gap-1 rounded-2xl border border-white/15 bg-black/60 p-1.5 backdrop-blur-md md:right-8"
      >
        {HEIGHTS.map((meters) => (
          <OptionButton
            key={meters}
            selected={meters === current.meters}
            onClick={() => selectPano(meters, current.point)}
          >
            {meters}m
          </OptionButton>
        ))}
      </nav>

      <nav
        aria-label="Select point"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-1 rounded-2xl border border-white/15 bg-black/60 p-1.5 backdrop-blur-md md:bottom-8"
      >
        {POINTS.map((point) => (
          <OptionButton
            key={point}
            selected={point === current.point}
            onClick={() => selectPano(current.meters, point)}
          >
            Point {point}
          </OptionButton>
        ))}
      </nav>
    </main>
  );
}
