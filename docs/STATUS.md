PROJECT: Cinthara
STATUS: SHIPPED
REFERENCE: https://hippocraticai.com/ (layout, type, and visual system only)
NEW BRAND: Cinthara — cinthara.site — Lagos, Nigeria — Adedayo Oluwatimileyin, adedayooluwatimileyin@cinthara.site
ONE-LINE PITCH: Cinthara calls patients for scheduling, intake, and follow-up, and leaves the medical decision with a clinician.
COMPLETED:
- Fresh Next.js App Router app with TypeScript and Tailwind, scaffolded with pnpm at startup/apps/cinthara
- Captured homepage rendered from public/rendered_homepage.html via dangerouslySetInnerHTML; captured CSS loaded after Tailwind
- Every visible sentence, logo, customer mark, and statistic rewritten as Cinthara; brand copy lives in src/config/site.ts
- Homepage header reused on public pages; hover menus; Log in and Sign up are the public actions
- Product, team, about, contact, privacy, terms, and the remaining menu pages
- Signup and login forms that do not create a session
- robots.txt, sitemap.xml, llms.txt, metadata, and JSON-LD using the same company facts
- Local pnpm build and production deploy on Vercel
- This directory initialized as its own git repo
PRODUCT MEDIA: Three original sketches on /product (public/product/call-list.svg, script-review.svg, handoff-note.svg). No owner video. CAC registration RC-PENDING-OWNER is printed as pending and is not a certificate.
PUBLIC FILES: /robots.txt, /sitemap.xml, /llms.txt, metadata in src/app/layout.tsx, JSON-LD in src/components/JsonLd.tsx
VERIFICATION: pnpm build completed locally and on Vercel (72 static pages). In the browser, Company hover opened About through Contact; /about, /product, and /team use the homepage header; /product Sign up goes to /signup; team links print https://lanre.wtf and https://mtellect.github.io/; empty login says "Enter your email and password."; a filled login says "Your account is still under review, so you can't sign in yet."; signup says "Thank you for signing up. We are reviewing your account." Production HTML at https://cinthara.vercel.app includes logo-dark.svg and "A voice that calls patients" and does not include Hippocratic or Polaris.
KNOWN LIMITATIONS: Login and signup do not start a session. The four homepage stats are early rehearsal figures (18 scripts in review, 6 clinics in design conversations, 4.2k practice calls, 3 jobs on the line). Six call-note images and the logo link to /. Vercel Authentication is on, so the deployment is not anonymously public. cinthara.site is not attached to the Vercel project yet.
OWNER INPUT STILL NEEDED: The real CAC registration number, when it exists. DNS for cinthara.site pointed at this Vercel project. A decision on turning off Deployment Protection so visitors can open the site without a Vercel login. Live clinic numbers when they replace the rehearsal stats. A product video, if one should be shown.
GITHUB: https://github.com/rightpossiblecom/cinthara
VERCEL: Project rightcoms-projects/cinthara. Production alias https://cinthara.vercel.app. This deploy https://cinthara-g1gf5ttzo-rightcoms-projects.vercel.app. Inspect https://vercel.com/rightcoms-projects/cinthara/88eMCi4smmBh8KLJ1kYcGW4Fg6wG. Team rightcoms-projects. Identity rightpossiblecom.
NEXT ACTION: Attach cinthara.site to the Vercel project and turn off Deployment Protection if the site should be public without a Vercel login.
