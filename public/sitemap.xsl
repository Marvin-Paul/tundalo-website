<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sm="http://www.sitemaps.org/schemas/sitemap/0.9">

  <xsl:output method="html" encoding="UTF-8" indent="yes" />

  <xsl:template match="/sm:urlset">
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Tundalo sitemap</title>
        <style>
          body {
            margin: 0;
            background: #faf8f4;
            color: #172033;
            font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
          }
          main { max-width: 760px; margin: 0 auto; padding: 48px 20px; }
          h1 { margin: 0 0 8px; font-size: 28px; letter-spacing: -0.02em; }
          p { margin: 0 0 28px; color: #45516a; line-height: 1.6; }
          ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
          li {
            background: #fff;
            border: 1px solid #e7e1d7;
            border-radius: 14px;
            padding: 16px 18px;
            box-shadow: 0 18px 40px -30px rgba(23, 32, 51, 0.4);
          }
          a { color: #4f46e5; font-weight: 650; word-break: break-all; }
          small { display: block; margin-top: 6px; color: #5f6a80; }
        </style>
      </head>
      <body>
        <main>
          <h1>Tundalo sitemap</h1>
          <p>These are the public pages on this site. The XML version is used by search engines.</p>
          <ul>
            <xsl:for-each select="sm:url">
              <li>
                <a href="{sm:loc}"><xsl:value-of select="sm:loc" /></a>
                <small>
                  Updated <xsl:value-of select="sm:lastmod" />
                  · Change frequency: <xsl:value-of select="sm:changefreq" />
                  · Priority: <xsl:value-of select="sm:priority" />
                </small>
              </li>
            </xsl:for-each>
          </ul>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
