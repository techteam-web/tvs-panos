// Highest first. View 1 and View 2 are the two spots the drone shot from.
export const PANOS = [
  {
    id: '1-dji_0288_126m',
    meters: '126',
    spot: 'View 1',
    view: { yaw: 0.041366078161354736, pitch: 0.040398694167668836, fov: 1.38217411905719 },
  },
  {
    id: '2-dji_0289_126m',
    meters: '126',
    spot: 'View 2',
    view: { yaw: 0.17224401488573093, pitch: 0.0122929010796895, fov: 1.1443446525724077 },
  },
  {
    id: '0-dji_0287_1069m',
    meters: '106.9',
    spot: 'View 1',
    view: { yaw: -0.03400748464273562, pitch: -0.07312243934864249, fov: 1.38217411905719 },
  },
  {
    id: '3-dji_0290_106m',
    meters: '106',
    spot: 'View 2',
    view: { yaw: 0.026851615592047295, pitch: -0.014841590507197466, fov: 1.38217411905719 },
  },
];

export const FACE_SIZE = 3600;

export const LEVELS = [
  { tileSize: 256, size: 256, fallbackOnly: true },
  { tileSize: 512, size: 512 },
  { tileSize: 512, size: 1024 },
  { tileSize: 512, size: 2048 },
  { tileSize: 512, size: 4096 },
];
