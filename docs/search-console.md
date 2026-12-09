# Google Search Console: kya karna hai

Ye kaam aap ko Google ke dashboard mein khud karna hai (https://search.google.com/search-console). Code se ye nahi ho sakta.

## 1. Pehli dafa (merge ke baad, ek hi baar)

Pehle check karein ke saare SEO PRs merge hain aur live site deploy ho chuki hai.

1. **Property jodein.** "Add property" mein `fitcalculato.com`. Verification ke liye DNS record sab se aasan hai. Agar domain Cloudflare par hai to wahin TXT record daalein.
2. **Sitemap submit karein.** Left menu: **Sitemaps** → "Add a new sitemap" → `sitemap.xml` → Submit. Status "Success" aana chahiye aur 27 URLs dikhne chahiye. (robots.txt mein bhi sitemap ka link hai.)
3. **Zaroori pages dobara check karwayein.** Upar search bar mein URL daal kar **URL Inspection** chalayein, phir "Request indexing" dabayein. Roz ki limit hoti hai, is liye in ko pehle karein:
   - `https://fitcalculato.com/`
   - `https://fitcalculato.com/calculators/zone-2-heart-rate-calculator`
   - `https://fitcalculato.com/calculators/vo2-max-calculator`
   - `https://fitcalculato.com/calculators/zone-2-heart-rate-calculator/guide`
   - `https://fitcalculato.com/calculators/vo2-max-calculator/guide`
   - paanchon articles: `/blogs/how-to-calculate-zone-2-heart-rate`, `/blogs/what-Is-zone-2-training`, `/blogs/zone-2-heart-rate-by-age`, `/blogs/zone-2-heart-rate-chart`, `/blogs/zone-2-heart-rate-zones-explained`
4. **Purani errors par "Validate fix" dabayein.** Left menu: **Pages** (Indexing). Agar neeche koi masla likha ho to us par click karke **Validate fix** dabayein:
   - "Duplicate, Google chose different canonical than user" ya "Alternate page with proper canonical tag" (purana masla: saare pages homepage ki taraf bhejte thay)
   - "Not found (404)" (toote hue links)
   Google check karne mein kuch din se hafte tak leta hai.

## 2. Har hafte (10 minute)

Har hafte ek hi din (jaise peer) ye dekhein aur neeche likh lein:

| Kahan | Kya dekhna hai | Kab kuch karna hai |
|---|---|---|
| **Pages** | Indexed aur Not indexed pages ki ginti | Koi naya "Not indexed" masla aaye to uski wajah kholein |
| **Sitemaps** | Last read tareekh aur URLs ki ginti | Ginti 27 se kam ho ya error ho |
| **Performance** | Clicks, impressions, average position, top queries | Kisi page ki impressions zyada hon magar clicks kam, to us ka title behtar karein |
| **Experience → Core Web Vitals** | Mobile aur Desktop mein "Poor" URLs | Koi "Poor" ho to PageSpeed Insights mein us page ko check karein |
| **Enhancements** | Article aur doosre structured data ki errors | Koi error aaye to us URL ko Rich Results Test mein chalayein |
| **Security & Manual actions** | Koi warning | Warning ho to foran dekhein |

Naye page ya article add karne par: `src/lib/categoryData.ts` mein ek jagah add karein, sitemap khud update ho jata hai. Phir wahi URL Inspection se "Request indexing" karein.

## 3. Note
- Naye pages ko index hone mein din ya hafte lag sakte hain. Ranking ki koi guarantee nahi.
- Sitemap mein abhi `lastModified` nahi hai, kyunke site par asli edit dates save nahi hoti.
