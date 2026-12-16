import Head from "next/head";
import Link from "next/link";

export default function Custom404() {
  return (
    <main className="errorPage">
      <Head>
        <title>404 — Page introuvable | Guillaume Jolibois</title>
        <meta name="robots" content="noindex" />
      </Head>
      <h1>404 — Page introuvable</h1>
      <p>Cette page n’existe pas ou a été déplacée.</p>
      <Link href="/">Retour à l’accueil</Link>
    </main>
  );
}
