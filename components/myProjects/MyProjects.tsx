import React, { useMemo, useState } from "react";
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
  const [technologyFilter, setTechnologyFilter] = useState("");
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(
    null,
  );
  const [showModal, setShowModal] = useState(false);
  const hasFilters = statusFilter !== "" || technologyFilter !== "";
  const visibleProjects = reversedProjectsList.filter(
    (project) =>
      (!statusFilter || project.state === statusFilter) &&
      (!technologyFilter || project.stacks.includes(technologyFilter)),
  );
  const projectCount = visibleProjects.length;

  const resetFilters = () => {
    setStatusFilter("");
    setTechnologyFilter("");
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
          <label className={myProjectsStyles.projectFilter}>
            Statut
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="">Tous les statuts</option>
              {Object.entries(projectStates).map(([state, name]) => (
                <option key={state} value={state}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label className={myProjectsStyles.projectFilter}>
            Technologie
            <select
              value={technologyFilter}
              onChange={(event) => setTechnologyFilter(event.target.value)}
            >
              <option value="">Toutes les technologies</option>
              {technologyOptions.map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className={myProjectsStyles.projectFilterReset}
            onClick={resetFilters}
            disabled={!hasFilters}
          >
            Réinitialiser
          </button>
          <p role="status" className={myProjectsStyles.projectFilterCount}>
            {projectCount === 0
              ? "Aucun projet ne correspond à ces filtres."
              : `${projectCount} ${projectCount === 1 ? "projet" : "projets"}`}
          </p>
        </div>

        <div className={myProjectsStyles.myProjectsContainer}>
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
