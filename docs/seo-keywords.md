# Zone 2 Calculator: Keyword Plan

Focus keyword: **zone 2 training calculator**

## Focus keyword
`zone 2 training calculator`

The one phrase the calculator page is built around. It appears in the title,
meta description, and should appear once in the H1 and in the first paragraph.

## Primary keyword
`zone 2 heart rate calculator`

The most common way people search for the same tool. It is the main
supporting phrase: use it in the H1, headings, and image alt text.

## Secondary keywords
Use each of these naturally in headings and body text. Do not repeat any of
them mechanically.

| Keyword | Where it fits |
| --- | --- |
| zone 2 heart rate by age | Blog: "Zone 2 Heart Rate by Age" |
| zone 2 heart rate zones | Blog: "Heart Rate Zones Explained" |
| zone 2 cardio calculator | Calculator page body text |
| zone 2 heart rate formula | Blog: "How to Calculate Zone 2 Heart Rate" |
| Tanaka formula heart rate | Calculator "How it works" section |
| Karvonen formula calculator | Calculator "How it works" section |
| heart rate reserve calculator | Calculator "How it works" section |

## Where it is applied in code
- `src/lib/seoKeywords.ts` holds the keywords (focus, primary, secondary).
- `src/lib/categoryData.ts`: Zone 2 calculator `SEO_tilte` and `SEO_description`
  use the focus keyword.
- `src/app/calculators/[slug]/page.tsx` passes the list to `metadata.keywords`.

Note: Google ignores the `keywords` meta tag. It is kept only for other
tools. Ranking comes from the title, headings, content and links.

## Rules
- Title under about 60 characters, description under about 160.
- One page, one focus keyword. The VO2 Max calculator does not reuse it.
- Do not stuff keywords; write for the reader first.
