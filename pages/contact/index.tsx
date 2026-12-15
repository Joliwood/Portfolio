import React, { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";

import Footer from "../../components/Footer";
import ThemeButton from "../../components/ThemeButton";

import { animationsStyles, homeStyles, contactStyles, myExperiencesStyles } from "#styles";

const Contact = () => {
  // Base64 encoded phone number to prevent scraping by bots
  const [phone, setPhone] = useState("");

  useEffect(() => {
    setPhone(atob("MDYgNjQgMzYgMjEgNzk="));
  }, []);

  return (
    <div className={contactStyles.contactArea}>
      <Head>
        <title>
          Développeur Full Stack - JS | TS | SQL - Contact - Guillaume Jolibois
        </title>
        <link rel="canonical" href="https://guillaume-jolibois.fr/contact/" />
      </Head>

      <div className="separationEnsemble">
        <div className="separationbar" />
        <h2>Contact</h2>
        <div className="separationbar" />
      </div>

      <div className={`${contactStyles.contactContainer} ${animationsStyles.borderSequence}`}>
        <div className={`${homeStyles.homeDescriptionContainer} ${animationsStyles.animatedBorderFromMiddleLeft} ${contactStyles.descriptionContainer}`}>
          <div className={homeStyles.homeDescription}>
            <h1>Guillaume Jolibois</h1>
            <h2>Comment me contacter ?</h2>

            <address className={contactStyles.contactLinks}>
              <a
                href="https://www.linkedin.com/in/guillaume-jolibois-430426119/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <p>Linkedin</p>
              </a>
              <a href="mailto:jolibois.contact@gmail.com">
                <p>jolibois.contact@gmail.com</p>
              </a>
              <p>
                <span className={contactStyles.phoneNumber}>{phone}</span>
              </p>
            </address>

            <div className={homeStyles.homeLogosLinks}>
              <Link
                href="/"
                className={myExperiencesStyles.myExperiencesLinkButton}
              >
                <span className={myExperiencesStyles.myExperiencesLinkButtonText}>
                  Retourner au site
                </span>
              </Link>
              <ThemeButton />
            </div>
          </div>
        </div>

        <div className={homeStyles.homeLine} aria-hidden="true" />

        <Image
          src="/images/profilePicture.png"
          width={500}
          height={500}
          sizes="(max-width: 625px) 250px, (max-width: 1000px) 40vw, 400px"
          alt="Photo de profil de Guillaume Jolibois, développeur Full Stack"
          title="profile"
          className={`${homeStyles.homeProfilePicture} ${homeStyles.unselectable}`}
          priority
        />
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
