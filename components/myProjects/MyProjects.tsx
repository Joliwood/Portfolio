import React, { useMemo, useState } from "react";
import Image from "next/image";

import { MyProjectsData } from "../data";

import DetailsProject from "./DetailsProject";

import { myProjectsStyles } from "#styles";
import { type ProjectType } from "#types";

const reversedProjectsList = [...MyProjectsData].reverse();
const projectStates: Record<ProjectType["state"], string> = {
  DEPRECATED: "Déprécié",
  WIP: "En cours",
  DONE: "Terminé",
};

const MyProjects = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(
    null,
  );
  const [showModal, setShowModal] = useState(false);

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

      <div className={myProjectsStyles.myProjectsContainer}>
        {reversedProjectsList.map((data) => (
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

      {projectModalJSX}
    </section>
  );
};

export default MyProjects;
