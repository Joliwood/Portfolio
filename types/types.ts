import type { JSX } from "react";

export type CompetenceType = {
  img?: string;
  name: string;
  svg?: JSX.Element;
  isFavoriteStack?: boolean;
};

export type ArrayElementType<T> = T extends (infer U)[] ? U : never;

export type ProjectType = {
  title: string;
  img: string;
  imgTag: string;
  summary: string;
  descriptions: string[];
  link: string | null;
  siteOffline?: boolean;
  legacy?: {
    stacks: string[];
    img: string;
    description: string;
    link: string;
    github: string;
  };
  github?: string;
  githubs?: { title: string; link: string }[];
  preview?: string;
  stacks: string[];
  state: "DEPRECATED" | "WIP" | "DONE";
};
