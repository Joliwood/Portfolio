import React from "react";
import { FiArrowUpRight, FiGithub, FiLock, FiMonitor, FiWifiOff } from "react-icons/fi";

import { myProjectsStyles as styles } from "#styles";
import { type ProjectType } from "#types";

type Props = {
  selectedProject: ProjectType;
};

const ProjectLink = ({ selectedProject: project }: Props) => {
  const repositories = [
    ...(project.github ? [{ title: "GitHub", link: project.github }] : []),
    ...(project.githubs ?? []),
  ];

  return (
    <>
      {project.siteOffline ? (
        <span><FiWifiOff aria-hidden="true" /> Site hors ligne</span>
      ) : !project.link && (
        <span><FiMonitor aria-hidden="true" /> Projet local</span>
      )}
      {repositories.map(({ title, link }) =>
        link === "Non disponible" ? (
          <span key={title}>
            <FiLock aria-hidden="true" />
            {title === "GitHub" ? "Dépôt privé" : title}
          </span>
        ) : (
          <a key={link} href={link} target="_blank" rel="noopener noreferrer">
            <FiGithub aria-hidden="true" /> {title.replace("Github", "GitHub")}
          </a>
        ),
      )}
      {project.link && !project.siteOffline && (
        <a
          className={styles.visitProject}
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          Voir le projet <FiArrowUpRight aria-hidden="true" />
        </a>
      )}
    </>
  );
};

export default ProjectLink;
