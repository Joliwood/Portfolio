import React, { useState } from "react";
import { Modal } from "react-bootstrap";
import Image from "next/image";
import { FiArrowLeft, FiX } from "react-icons/fi";

import useReducedMotion from "../useReducedMotion";
import TechnologyIcon from "./TechnologyIcon";
import ProjectLink from "./ProjectButtonLink";
import { projectStates, technologyLabel } from "./projectLabels";

import { myProjectsStyles as styles } from "#styles";
import { type ProjectType } from "#types";

type Props = {
  closeModal: () => void;
  imageUrl: string;
  selectedProject: ProjectType;
  showModal: boolean;
};

const ProjectPreview = ({ src, fallback, alt }: {
  src: string;
  fallback: string;
  alt: string;
}) => {
  const reducedMotion = useReducedMotion();
  const isGif = /\.gif(?:[?#]|$)/i.test(src);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">(
    isGif ? "loading" : "ready",
  );

  return (
    <div className={styles.dialogPreview}>
      <Image
        src={(reducedMotion && isGif) || status === "fallback" ? fallback : src}
        alt={alt}
        fill
        unoptimized
        loading="eager"
        onLoad={() => setStatus((current) => current === "loading" ? "ready" : current)}
        onError={() => setStatus("fallback")}
      />
      {!reducedMotion && status === "loading" && (
        <div className={styles.previewLoader} role="status">
          Chargement de la présentation...
        </div>
      )}
    </div>
  );
};

const ProjectStack = ({ stacks }: { stacks: string[] }) => {
  if (!stacks.length) return null;

  return (
    <section className={styles.dialogStack}>
      <h4>Technologies</h4>
      <ul>
        {stacks.map((stack) => (
          <li key={stack}>
            <TechnologyIcon id={stack} size={18} />
            {technologyLabel(stack)}
          </li>
        ))}
      </ul>
    </section>
  );
};

const DetailsProject = ({
  closeModal,
  imageUrl,
  selectedProject: project,
  showModal,
}: Props) => (
  <Modal
    className={styles.detailsProjectContainer}
    dialogClassName={styles.projectDialog}
    contentClassName={styles.dialogContent}
    show={showModal}
    onHide={closeModal}
    aria-labelledby="project-details-title"
  >
    <div className={styles.dialogHeader}>
      <div>
        <h3 id="project-details-title">{project.title}</h3>
        <span data-state={project.state}>{projectStates[project.state]}</span>
      </div>
      <button type="button" aria-label="Fermer les détails" onClick={closeModal}>
        <FiX aria-hidden="true" size={21} />
      </button>
    </div>

    <div className={styles.dialogBody}>
      <ProjectPreview
        key={imageUrl}
        src={imageUrl}
        fallback={project.img}
        alt={project.imgTag}
      />
      <div
        className={styles.dialogDescription}
        role="region"
        aria-label="Description du projet"
        tabIndex={0}
      >
        <p>{project.summary}</p>
        {project.descriptions.map((description) => (
          <p key={description}>{description}</p>
        ))}
        {project.legacy && (
          <details className={styles.legacyProject}>
            <summary>Version d’origine</summary>
            <p>{project.legacy.description}</p>
            <Image
              className={styles.dialogPreview}
              src={project.legacy.img}
              alt={`Première version de ${project.title}`}
              width={500}
              height={300}
              unoptimized
            />
            <ProjectStack stacks={project.legacy.stacks} />
            <div>
              <a href={project.legacy.link} target="_blank" rel="noopener noreferrer">
                Ancien site ↗
              </a>
              <a href={project.legacy.github} target="_blank" rel="noopener noreferrer">
                GitHub d’origine ↗
              </a>
            </div>
          </details>
        )}
      </div>

      <ProjectStack stacks={project.stacks} />
    </div>

    <div className={styles.dialogFooter}>
      <button type="button" onClick={closeModal}>
        <FiArrowLeft aria-hidden="true" /> Retour aux projets
      </button>
      <ProjectLink selectedProject={project} />
    </div>
  </Modal>
);

export default DetailsProject;
