import { type ProjectType } from "#types";

export const projectStates: Record<ProjectType["state"], string> = {
  WIP: "En cours",
  DONE: "Terminé",
  DEPRECATED: "Déprécié",
};

const technologyNames: Partial<Record<string, string>> = {
  affinityDesigner: "Affinity Designer",
  api: "API",
  appolo: "Apollo",
  daisyui: "daisyUI",
  ejs: "EJS",
  graphql: "GraphQL",
  i18next: "i18next",
  materialui: "Material UI",
  mongodb: "MongoDB",
  next: "Next.js",
  node: "Node.js",
  psql: "PostgreSQL",
  reactNative: "React Native",
  shadncui: "shadcn/ui",
  socketIo: "Socket.IO",
  sql: "SQL",
  styledcomponents: "styled-components",
  tailwindcss: "Tailwind CSS",
  typescript: "TypeScript",
};

export const technologyLabel = (id: string) =>
  technologyNames[id] ?? id.charAt(0).toUpperCase() + id.slice(1);
