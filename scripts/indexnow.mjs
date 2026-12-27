// Tells Bing and the other IndexNow search engines which pages changed. Google does not use IndexNow.
// Run after the change is live, and only for pages that really changed:
//   node scripts/indexnow.mjs /blogs/zone-2-heart-rate-by-age /calculators/vo2-max-calculator
//   node scripts/indexnow.mjs --all     (every URL in the live sitemap)

const host = 'fitcalculato.com';
const key = 'ce578aa812acf9609b744ae0faa07c0e'; // public by design: must match public/<key>.txt

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error('Pass the paths that changed, or --all.');
  process.exit(1);
}

let urlList;
if (args.includes('--all')) {
  const sitemap = await fetch(`https://${host}/sitemap.xml`);
  if (!sitemap.ok) throw new Error(`Sitemap returned ${sitemap.status}`);
  urlList = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
} else {
  urlList = args.map((path) => new URL(path, `https://${host}`).href);
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});

console.log(`Sent ${urlList.length} URLs. IndexNow answered ${response.status} ${response.statusText}`);
if (!response.ok) {
  console.error(await response.text());
  process.exit(1);
}
