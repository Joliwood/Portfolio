import React, { type JSX } from "react";
import { Html, Head, Main, NextScript } from "next/document";

import { themeStorageKey } from "../utils/theme";

const restoreTheme = `
  try {
    const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
    if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
  } catch {}
`;

const Document = (): JSX.Element => {
  return (
    <Html lang="fr">
      <Head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
        <link rel="icon" type="image/png" sizes="192x192" href="/logo192.png" />
        <link rel="apple-touch-icon" href="/logo192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/logo512.png" />
        <link
          rel="alternate"
          type="application/xml"
          title="Sitemap"
          href="/sitemap.xml"
        />
        <link rel="manifest" href="/manifest.json" />
      </Head>

      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
};

export default Document;
