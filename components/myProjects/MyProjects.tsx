import React, { useMemo, useState } from "react";
import { FiCheck, FiChevronDown, FiLayers, FiRotateCcw } from "react-icons/fi";
import Image from "next/image";

import { MyProjectsData } from "../data";

import DetailsProject from "./DetailsProject";

import { myProjectsStyles } from "#styles";
import { type ProjectType } from "#types";

const reversedProjectsList = [...MyProjectsData].reverse();
const projectStates: Record<ProjectType["state"], string> = {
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
  shadncui: "shadcn/ui",
  socketIo: "Socket.IO",
  sql: "SQL",
  styledcomponents: "styled-components",
  tailwindcss: "Tailwind CSS",
  typescript: "TypeScript",
};

const technologyOptions = Array.from(
  new Set(MyProjectsData.flatMap((project) => project.stacks)),
  (id) => ({
    id,
    name: technologyNames[id] ?? id.charAt(0).toUpperCase() + id.slice(1),
  }),
).sort((a, b) => a.name.localeCompare(b.name, "fr"));

const MyProjects = () => {
  const [statusFilter, setStatusFilter] = useState("");
  const [technologies, setTechnologies] = useState<string[]>([]);
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(
    null,
  );
  const [showModal, setShowModal] = useState(false);
  const hasFilters = statusFilter !== "" || technologies.length > 0;
  const statusProjects = reversedProjectsList.filter(
    (project) => !statusFilter || project.state === statusFilter,
  );
  const visibleProjects = statusProjects.filter((project) =>
    technologies.every((id) => project.stacks.includes(id)),
  );
  const technologyCounts = technologyOptions.map(({ id, name }) => ({
    id,
    name,
    count: visibleProjects.filter((project) => project.stacks.includes(id)).length,
  }));
  const projectCount = visibleProjects.length;

  const resetFilters = () => {
    setStatusFilter("");
    setTechnologies([]);
  };

  const openModal = (project: ProjectType) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const projectModalJSX = useMemo(() => {
    if (selectedProject == null) {
      return null;
    }

    return (
      <DetailsProject
        closeModal={closeModal}
        imageUrl={selectedProject.gif ?? selectedProject.img}
        selectedProject={selectedProject}
        showModal={showModal}
      />
    );
  }, [selectedProject, showModal]);

  return (
    <section className={myProjectsStyles.myProjectsArea} id="myProjectsArea" aria-label="Projets">
      <div className="separationEnsemble">
        <div className="separationbar" />
        <h2>Mes projets</h2>
        <div className="separationbar" />
      </div>

      <div className={myProjectsStyles.projectListing}>
        <div
          className={myProjectsStyles.projectFilters}
          role="group"
          aria-label="Filtres des projets"
        >
          <fieldset className={myProjectsStyles.projectFilter}>
            <legend>Statut</legend>
            <div className={myProjectsStyles.statusOptions}>
              {Object.entries({ "": "Tous", ...projectStates }).map(([state, name]) => (
                <label key={state}>
                  <input
                    type="radio"
                    name="project-status"
                    value={state}
                    checked={statusFilter === state}
                    onChange={() => setStatusFilter(state)}
                  />
                  <span>{name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <button
            type="button"
            className={myProjectsStyles.technologyToggle}
            popoverTarget="project-technologies"
            data-active={technologies.length > 0}
          >
            <FiLayers aria-hidden="true" />
            Technologies{technologies.length > 0 && ` (${technologies.length})`}
            <FiChevronDown aria-hidden="true" />
          </button>
          <div
            id="project-technologies"
            popover="auto"
            role="group"
            aria-label="Technologies"
            className={myProjectsStyles.technologies}
          >
            <div className={myProjectsStyles.technologyGrid}>
              <button
                type="button"
                className={myProjectsStyles.clearTechnologies}
                onClick={() => setTechnologies([])}
              >
                <FiRotateCcw aria-hidden="true" />
                Toutes les technologies
                <strong>{statusProjects.length}</strong>
              </button>
              {technologyCounts.map(({ id, name, count }) => (
                <label key={id} title={name}>
                  <input
                    type="checkbox"
                    aria-label={`${name}, ${count} projet${count > 1 ? "s" : ""}`}
                    checked={technologies.includes(id)}
                    onChange={(event) => {
                      const checked = event.target.checked;
                      setTechnologies((current) =>
                        checked
                          ? [...current, id]
                          : current.filter((value) => value !== id),
                      );
                    }}
                  />
                  <span data-empty={count === 0}>
                    <Image
                      src={`/images/competence/${id}Logo.png`}
                      alt=""
                      width={22}
                      height={22}
                    />
                    <strong aria-hidden="true">{count}</strong>
                    <FiCheck aria-hidden="true" />
                  </span>
                </label>
              ))}
            </div>
          </div>
          <button
            type="button"
            className={myProjectsStyles.projectFilterReset}
            onClick={resetFilters}
            disabled={!hasFilters}
          >
            <FiRotateCcw aria-hidden="true" /> Réinitialiser
          </button>
          <p role="status" className={myProjectsStyles.projectFilterCount}>
            {projectCount} {projectCount > 1 ? "projets" : "projet"}
          </p>
        </div>

        <div className={myProjectsStyles.myProjectsContainer}>
          {projectCount === 0 && (
            <div className={myProjectsStyles.emptyProjects}>
              <p>Aucun projet ne correspond à ces filtres.</p>
              <button
                type="button"
                className={myProjectsStyles.projectFilterReset}
                onClick={statusProjects.length ? () => setTechnologies([]) : resetFilters}
              >
                <FiRotateCcw aria-hidden="true" />
                {statusProjects.length ? "Effacer les technologies" : "Réinitialiser les filtres"}
              </button>
            </div>
          )}
          {visibleProjects.map((data) => (
            <div key={data.title} data-aos="fade-up">
              <article className={myProjectsStyles.myProjectIndividualContainer}>
                <Image
                  src={data.img}
                  alt={data.imgTag}
                  title={data.imgTag}
                  width={500}
                  height={500}
                  sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 900px) calc(50vw - 28px), (max-width: 1132px) calc(33.33vw - 27px), 351px"
                  className={myProjectsStyles.myProjectsPicture}
                />
                <div className={myProjectsStyles.projectCardBody}>
                  <div>
                    <div className={myProjectsStyles.projectCardHeading}>
                      <h3 className={myProjectsStyles.myProjectsTitle}>
                        {data.title}
                      </h3>
                      <span
                        className={myProjectsStyles.projectState}
                        data-state={data.state}
                      >
                        {projectStates[data.state]}
                      </span>
                    </div>
                    <p className={myProjectsStyles.projectSummary}>
                      {data.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    className={myProjectsStyles.projectDetailsButton}
                    aria-label={`Détails de ${data.title}`}
                    aria-haspopup="dialog"
                    onClick={() => openModal(data)}
                  >
                    Détails <span aria-hidden="true">↗</span>
                  </button>
                </div>
                {data.stacks.length > 0 && (
                  <ul
                    className={myProjectsStyles.myProjectStacksContainer}
                    aria-label="Technologies du projet"
                    tabIndex={0}
                  >
                    {data.stacks.map((stack) => (
                      <li key={stack}>
                        <Image
                          src={`/images/competence/${stack}Logo.png`}
                          alt={stack}
                          title={stack}
                          width={16}
                          height={16}
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </div>
          ))}
        </div>
      </div>

      {projectModalJSX}
    </section>
  );
};

export default MyProjects;
