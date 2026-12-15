import React from "react";
import { Button, Modal } from "react-bootstrap";
import Image from "next/image";

import ProjectLink from "./ProjectButtonLink";

import { myProjectsStyles } from "#styles";
import { type ProjectType } from "#types";

type Props = {
  closeModal: () => void;
  imageUrl: string;
  selectedProject: ProjectType;
  showModal: boolean;
};

const DetailsProject = (props: Props) => {
  const { closeModal, imageUrl, selectedProject, showModal } = props;

  const { stacks } = selectedProject;

  return (
    <Modal
      className={myProjectsStyles.detailsProjectContainer}
      show={showModal}
      onHide={closeModal}
      aria-labelledby="project-details-title"
    >
      <h3 id="project-details-title">{selectedProject.title}</h3>
      <Image
        src={imageUrl}
        alt={selectedProject.title}
        title={selectedProject.title}
        width={500}
        height={500}
        unoptimized
      />

      <div className={myProjectsStyles.detailsProjectSeparationLine}>
        {selectedProject.descriptions.map((description) => (
          <p key={description}>{description}</p>
        ))}
      </div>

      <h4>Récapitulatif des compétences utilisées pour ce projet : </h4>
      <div
        className={`${myProjectsStyles.detailsProjectStacksContainer} ${myProjectsStyles.detailsProjectSeparationLine}`}
      >
        {stacks.map((stack, index) => (
          <div key={index}>
            <Image
              src={`/images/competence/${stack}Logo.png`}
              alt={stack}
              title={stack}
              width={35}
              height={35}
              unoptimized
            />
            <p>{stack}</p>
          </div>
        ))}
      </div>
      <div className={myProjectsStyles.detailsProjectLinksContainer}>
        {selectedProject.github &&
          (selectedProject.github === "Non disponible" ? (
            <h4 className="disabledButton">Github privé</h4>
          ) : (
            <a
              href={selectedProject.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <h4>Voir le Github</h4>
            </a>
          ))}
        {selectedProject.githubs &&
          selectedProject.githubs.map((github) =>
            github.link === "Non disponible" ? (
              <h4 className="disabledButton" key={github.title}>
                Github privé
              </h4>
            ) : (
              <a
                href={github.link}
                target="_blank"
                rel="noopener noreferrer"
                key={github.title}
              >
                <h4>{github.title}</h4>
              </a>
            ),
          )}
        <ProjectLink selectedProject={selectedProject} />
        <button type="button" onClick={closeModal}>
          <h4>Retourner aux projets</h4>
        </button>
      </div>
      <Button
        className={myProjectsStyles.detailsProjectCloseModalButton}
        onClick={closeModal}
      >
        X
      </Button>
    </Modal>
  );
};

export default DetailsProject;
