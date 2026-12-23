export const iconPaths = {
  exchange: 'M3 7h18l-4-4M21 17H3l4 4',
  wrench: 'M21 6a6 6 0 0 1-7.5 7.5L6 21a2.1 2.1 0 0 1-3-3l7.5-7.5A6 6 0 0 1 18 3l-4 4 3 3z',
  quality: 'M9 3H4v18h16V3h-5M9 2h6v4H9zM8 13l3 3 5-6',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  results: 'M8 3H5v18h14V3h-3M9 2h6v4H9zM8 11h8M8 15h5',
  identity: 'M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM5 21v-3a7 7 0 0 1 14 0v3M17 9h5m-2-2v4',
  shield: 'M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6L12 2ZM8 12l3 3 5-6',
  interface: 'M3 3h18v18H3zM3 8h18M8 8v13M12 12h5m-5 4h3',
  instrument: 'M8 2h8v20H8zM10 5h4v5h-4zM11 15h2m-2 3h2M4 6v12m16-12v12',
  network: 'M9 2h6v6H9zM2 16h6v6H2zm14 0h6v6h-6zM12 8v4M5 16v-4h14v4',
  plus: 'M12 5v14M5 12h14',
} as const;

export type IconName = keyof typeof iconPaths;

export function isIconName(name: string): name is IconName {
  return Object.hasOwn(iconPaths, name);
}
