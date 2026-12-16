import Head from "next/head";

const origin = "https://guillaume-jolibois.fr";
const pages = {
  home: {
    title: "Guillaume Jolibois — Développeur Full Stack TypeScript & Rust",
    description: "Découvrez les projets, les compétences et le parcours de Guillaume Jolibois, développeur Full Stack spécialisé en TypeScript et Rust.",
    url: origin + "/",
  },
  contact: {
    title: "Contact — Guillaume Jolibois, développeur Full Stack",
    description: "Contactez Guillaume Jolibois par e-mail, téléphone ou LinkedIn pour échanger sur une mission freelance ou un poste en développement TypeScript et Rust.",
    url: origin + "/contact",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": origin + "/#person",
      name: "Guillaume Jolibois",
      jobTitle: "Développeur Full Stack TypeScript & Rust",
      description:
        "Développeur Full Stack / Backend spécialisé en TypeScript et Rust. Architecte d'applications robustes, prédictibles et scalables. Disponible en contrat ou freelance.",
      url: pages.home.url,
      email: "jolibois.contact@gmail.com",
      image: origin + "/images/profilePicture.png",
      sameAs: [
        "https://www.linkedin.com/in/guillaume-jolibois-430426119/",
        "https://github.com/Joliwood",
      ],
      knowsAbout: [
        "TypeScript",
        "Rust",
        "JavaScript",
        "SQL",
        "React",
        "Next.js",
        "Node.js",
        "GraphQL",
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "Architecture Hexagonale",
        "Clean Code",
        "gRPC",
        "RabbitMQ",
        "Tailwind CSS",
        "Storybook",
      ],
    },
    {
      "@type": "ProfilePage",
      "@id": origin + "/#webpage",
      name: "Portfolio de Guillaume Jolibois — Développeur Full Stack TypeScript & Rust",
      url: pages.home.url,
      description:
        "Portfolio de Guillaume Jolibois, développeur Full Stack spécialisé en TypeScript et Rust.",
      mainEntity: { "@id": origin + "/#person" },
    },
  ],
};

export default function PageHead({ page }: { page: keyof typeof pages }) {
  const { title, description, url } = pages[page];
  const image = origin + "/images/portfolio-social.jpg";
  const imageAlt = "Guillaume Jolibois — Développeur Full Stack TypeScript et Rust";
  const home = page === "home";

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={home ? "profile" : "website"} />
      <meta property="og:site_name" content="Portfolio — Guillaume Jolibois" />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
      {home && <meta property="profile:first_name" content="Guillaume" />}
      {home && <meta property="profile:last_name" content="Jolibois" />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(home ? jsonLd : {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: title,
          description,
          url,
          about: { "@id": origin + "/#person" },
        }) }}
      />
    </Head>
  );
}
