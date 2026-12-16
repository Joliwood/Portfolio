import Head from "next/head";
import Link from "next/link";

export default function Custom500() {
  return (
    <main className="errorPage">
      <Head>
        <title>500 — Erreur du serveur | Guillaume Jolibois</title>
        <meta name="robots" content="noindex" />
      </Head>
      <h1>500 — Erreur du serveur</h1>
      <p>Une erreur est survenue. Merci de réessayer dans quelques instants.</p>
      <Link href="/">Retour à l’accueil</Link>
    </main>
  );
}
