import { ROLES, HACKATHONS, CERTS } from "@/portfolio/data";

// approximate star positions flattened into the stage box, north up
// `roles` are the stars that carry an entry from `entries`; the rest are companions
export const FORMATIONS = [
  {
    name: "Cassiopeia",
    sub: "Experience & achievements",
    entries: ROLES,
    stars: [[0.04, 0.3], [0.27, 0.72], [0.5, 0.42], [0.73, 0.78], [0.96, 0.36]],
    roles: [0, 1, 3, 4],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  {
    name: "Cygnus",
    sub: "Experience & achievements",
    entries: ROLES,
    stars: [[0.5, 0.06], [0.5, 0.42], [0.5, 0.94], [0.1, 0.3], [0.9, 0.56], [0.3, 0.36], [0.7, 0.49]],
    roles: [0, 2, 3, 4],
    lines: [[0, 1], [1, 2], [3, 5], [5, 1], [1, 6], [6, 4]],
  },
  {
    name: "Leo",
    sub: "Hackathons & code-a-thons",
    entries: HACKATHONS,
    stars: [[0.18, 0.82], [0.22, 0.5], [0.12, 0.28], [0.28, 0.1], [0.64, 0.46], [0.94, 0.6], [0.62, 0.74]],
    roles: [0, 3, 4, 5],
    lines: [[0, 1], [1, 2], [2, 3], [1, 4], [4, 5], [5, 6], [6, 0], [4, 6]],
  },
  {
    name: "North Star",
    sub: "Global certification",
    entries: CERTS,
    stars: [[0.5, 0.42]],
    roles: [0],
    lines: [],
  },
];

export const MAX_ROLES = Math.max(...FORMATIONS.map((f) => f.roles.length));
