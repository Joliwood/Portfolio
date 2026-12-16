import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FiChevronDown } from "react-icons/fi";

import { myExperiencesData } from "../data";

import { animationsStyles, myExperiencesStyles } from "#styles";
import { SimpleArray } from "#svg";
import { dateCalculator } from "#utils";

const initialCount = 3;
const remainingCount = myExperiencesData.length - initialCount;

const MyExperiences = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleExperiences = showAll
    ? myExperiencesData
    : myExperiencesData.slice(0, initialCount);
  const firstRevealedTitle = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (showAll) firstRevealedTitle.current?.focus({ preventScroll: true });
  }, [showAll]);

  const [stacksVisibility, setStacksVisibility] = useState(
    Array(myExperiencesData.length).fill(false),
  );
  const [stacks, setStacks] = useState(
    Array(myExperiencesData.length).fill(false),
  );
  const [rotatedStates, setRotatedStates] = useState(
    Array(myExperiencesData.length).fill(false),
  );

  const [currentDate, setCurrentDate] = useState<Date | null>(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    setCurrentDate(new Date());
  }, []);

  const handleToggleStacks = (index: number) => {
    const updatedStacks = [...stacks];
    updatedStacks[index] = !updatedStacks[index];
    setStacks(updatedStacks);

    const updatedStacksVisibility = [...stacksVisibility];
    updatedStacksVisibility[index] = !updatedStacksVisibility[index];
    setStacksVisibility(updatedStacksVisibility);

    setRotatedStates((prevStates) => {
      const newStates = [...prevStates];
      newStates[index] = !newStates[index];
      return newStates;
    });
  };

  return (
    <section
      className={myExperiencesStyles.myExperiencesArea}
      id="myExperienceArea"
      aria-label="Parcours"
    >
      <div className="separationEnsemble">
        <div className="separationbar" />
        <h2>Mon parcours</h2>
        <div className="separationbar" />
      </div>

      <div className={myExperiencesStyles.myExperiencesContainer}>
        {visibleExperiences.map((experience, index) => {
          const isOngoing =
            experience.dateEndMonth === "now" || experience.dateEndYear === "now";

          return (
            <div
              className={myExperiencesStyles.myExperiencesBlockContainer}
              data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
              key={experience.title}
            >
              <div
                className={myExperiencesStyles.myExperiencesDescriptionContainer}
              >
                <h3
                  className={myExperiencesStyles.myExperiencesTitle}
                  ref={index === initialCount ? firstRevealedTitle : undefined}
                  tabIndex={index === initialCount ? -1 : undefined}
                >
                  {experience.title}
                </h3>

                <p>
                  Début : {experience.dateStartMonth}/{experience.dateStartYear}
                  {isOngoing
                    ? " - En cours"
                    : ` - Fin ${experience.dateEndMonth}/${experience.dateEndYear}`}
                  {(!isOngoing || currentDate) &&
                    ` (${dateCalculator(
                      experience.dateStartMonth,
                      experience.dateStartYear,
                      experience.dateEndMonth,
                      experience.dateEndYear,
                      currentDate ?? undefined,
                    )})`}
                </p>

                {experience.descriptions.map((description) => (
                  <p
                    key={description}
                    className={myExperiencesStyles.myExperiencesDescriptionText}
                  >
                    {description}
                  </p>
                ))}

                <div className={myExperiencesStyles.myExperiencesLinksContainer}>
                  {experience.projectCreated.map((project) => (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      key={project.title}
                    >
                      <button
                        type="button"
                        className={myExperiencesStyles.myExperiencesLinkButton}
                      >
                        <h4
                          className={
                            myExperiencesStyles.myExperiencesLinkButtonText
                          }
                        >
                          {project.title}
                        </h4>
                      </button>
                    </a>
                  ))}
                </div>

                {experience.stacks.length > 0 && (
                  <button
                    type="button"
                    className={myExperiencesStyles.stacksToggler}
                    onClick={() => handleToggleStacks(index)}
                    aria-expanded={stacksVisibility[index]}
                  >
                    <div
                      className={
                        rotatedStates[index] ? animationsStyles.rotate90deg : ""
                      }
                    >
                      <SimpleArray />
                    </div>
                    <p>
                      {stacksVisibility[index] ? "Masquer la stack" : "Voir la stack"}
                    </p>
                  </button>
                )}
              </div>
              <div
                className={`${
                  myExperiencesStyles.myExperiencesCompetencesContainer
                } ${stacks[index] ? myExperiencesStyles.fadeInAnimation : ""}`}
                style={stacks[index] ? { display: "flex" } : { display: "none" }}
                ref={(ref) => {
                  itemRefs.current[index] = ref as never;
                }}
              >
                {experience.stacks.map((stack) => (
                  <Image
                    src={`/images/competence/${stack.toLowerCase().replaceAll(" ", "")}Logo.png`}
                    alt={stack}
                    title={stack}
                    width={35}
                    height={35}
                    key={stack}
                  />
                ))}
              </div>
            </div>
          );
        })}
        {!showAll && remainingCount > 0 && (
          <button
            type="button"
            className={myExperiencesStyles.showMore}
            onClick={() => setShowAll(true)}
          >
            Voir le reste de mes expériences
            <FiChevronDown aria-hidden="true" size={18} />
          </button>
        )}
      </div>
    </section>
  );
};

export default MyExperiences;
