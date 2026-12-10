// approximate star positions flattened into the stage box, north up
// `roles` are the stars that carry an entry (last one is Polaris); the rest are companions
// a third "tie" entry on a line draws it dashed, as a pointer toward Polaris
export const FORMATIONS = [
  {
    name: "Cassiopeia",
    stars: [[0.04, 0.4], [0.27, 0.8], [0.5, 0.52], [0.73, 0.86], [0.96, 0.46], [0.5, 0.03]],
    roles: [0, 1, 3, 4, 5],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5, "tie"]],
  },
  {
    name: "Cygnus",
    stars: [[0.5, 0.18], [0.5, 0.5], [0.5, 0.96], [0.12, 0.4], [0.9, 0.62], [0.3, 0.45], [0.7, 0.56], [0.14, 0.02]],
    roles: [0, 2, 3, 4, 7],
    lines: [[0, 1], [1, 2], [3, 5], [5, 1], [1, 6], [6, 4], [0, 7, "tie"]],
  },
];
