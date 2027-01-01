insert into public.blog_posts (
  slug,
  title,
  description,
  content,
  category,
  author,
  published_at,
  updated_at,
  published
) values (
  'aem-eds-tutorial-from-installation-to-production',
  'AEM Edge Delivery Services (EDS) Tutorial: From Installation to Production',
  'A practical AEM Edge Delivery Services tutorial covering project setup, local development, blocks, authoring, preview, publishing, Universal Editor and production deployment.',
  $eds_content$
'<div class="blog-kicker">AEM · 12 min read</div>
<h1>AEM Edge Delivery Services (EDS) Tutorial: From Installation to Production</h1>
<p class="blog-lead">A practical AEM Edge Delivery Services tutorial covering project setup, local development, blocks, authoring, preview, publishing, Universal Editor and production deployment.</p>
<div class="blog-meta">Published January 1, 2027 · Mageshkumar Rajendiran</div>
<div class="blog-toc"><strong>In this guide</strong><a href="#what-is-eds">What is AEM EDS?</a><a href="#architecture">Architecture</a><a href="#prerequisites">Prerequisites</a><a href="#project">Create the project</a><a href="#local">Local development</a><a href="#blocks">Build a block</a><a href="#authoring">Authoring and preview</a><a href="#production">Production and next steps</a></div>
<h2 id="what-is-eds">What is AEM Edge Delivery Services?</h2>
<p>Adobe Experience Manager Edge Delivery Services (EDS) is a modern delivery architecture for building fast, content-rich websites. It is designed around edge delivery and a lightweight web development model.</p>
<p>The frontend uses familiar technologies such as HTML, CSS and JavaScript. Content can be authored through supported document-based workflows or through AEM authoring experiences such as Universal Editor.</p>
<h2 id="architecture">AEM EDS architecture</h2>
<p>A simplified production flow looks like this:</p>
<pre class="blog-code"><code>Authoring
   ↓
Content source / AEM
   ↓
EDS / Edge delivery
   ↓
CDN / Edge
   ↓
Browser

Developer workflow
   ↓
GitHub repository
   ↓
Local development
   ↓
Preview
   ↓
Production</code></pre>
<p>One of the biggest differences from traditional AEM is that the frontend project becomes a first-class part of the delivery architecture. Blocks, styles, JavaScript and project configuration live in Git.</p>
<h2 id="prerequisites">Prerequisites</h2>
<ul><li>GitHub account and an EDS project repository</li><li>Node.js and npm</li><li>Git</li><li>An Adobe environment when using AEM authoring or Universal Editor</li><li>Basic HTML, CSS and JavaScript knowledge</li></ul>
<h2 id="project">Create your first EDS project</h2>
<p>Start with Adobe's current EDS boilerplate rather than creating the project structure manually. The boilerplate gives you conventions for blocks, scripts, styles and development tooling.</p>
<pre class="blog-code"><code>git clone &lt;your-repository-url&gt;
cd &lt;your-project&gt;
npm install</code></pre>
<h2 id="local">Run EDS locally</h2>
<p>Install the Adobe AEM CLI if it is not already available:</p>
<pre class="blog-code"><code>npm install -g @adobe/aem-cli
aem up</code></pre>
<p>The local development server normally runs on <code>http://localhost:3000</code>. This gives you a fast feedback loop while developing blocks and styling.</p>
<h2 id="blocks">Build your first block</h2>
<p>Blocks are one of the most important EDS concepts. A block normally has a JavaScript file for decoration and a CSS file for presentation.</p>
<pre class="blog-code"><code>blocks/
  hero/
    hero.js
    hero.css

  cards/
    cards.js
    cards.css</code></pre>
<p>For a simple block, the JavaScript entry point can follow this pattern:</p>
<pre class="blog-code"><code>export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) =&gt; row.classList.add('hero-row'));
}</code></pre>
<h2 id="authoring">Authoring, preview and publishing</h2>
<p>EDS separates content authoring from frontend implementation. Depending on the project setup, authors can work with document-based content or with AEM and Universal Editor.</p>
<p>This separation is useful for enterprise teams: authors can update content without requiring a frontend deployment, while developers evolve blocks and site behaviour through Git.</p>
<h2 id="production">Production deployment</h2>
<p>A production EDS implementation should include more than simply getting a page to render. Before launch, validate responsive behaviour, accessibility, metadata, canonical URLs, redirects, analytics, performance and error handling.</p>
<ul><li>Repository and branch strategy established</li><li>Preview workflow verified</li><li>Production domain configured</li><li>SEO metadata and canonical URLs verified</li><li>Sitemap and robots rules verified</li><li>Analytics and consent requirements verified</li><li>Core Web Vitals and mobile performance tested</li><li>404 and redirect behaviour tested</li></ul>
<h2>Where Universal Editor fits</h2>
<p>For modern AEM projects, Universal Editor is an important part of the learning path. It allows authors to edit structured content in a visual experience while the frontend remains an EDS implementation.</p>
<h2>Traditional AEM vs EDS</h2>
<div class="blog-table-wrap"><table><thead><tr><th>Area</th><th>Traditional AEM</th><th>EDS</th></tr></thead><tbody><tr><td>Frontend</td><td>HTL/components + clientlibs</td><td>Web-first HTML/CSS/JS blocks</td></tr><tr><td>Delivery</td><td>Publish + Dispatcher + CDN</td><td>Edge delivery + CDN</td></tr><tr><td>Development</td><td>AEM SDK/project build</td><td>Git + local web development</td></tr><tr><td>Authoring</td><td>AEM Sites authoring</td><td>Document-based and/or Universal Editor</td></tr></tbody></table></div>
<h2>Next in this series</h2>
<p>This is the first article in the Technoread AEM EDS series. Next we will build a real project step by step: project structure, custom blocks, Universal Editor, forms, API integration, SEO, performance, CI/CD and production deployment.</p>
<div class="blog-callout"><strong>Official Adobe documentation</strong><p>Always cross-check implementation details against Adobe's current Edge Delivery Services documentation because the tooling and authoring capabilities continue to evolve.</p><a href="https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/build/tutorial" target="_blank" rel="noreferrer">Read Adobe's current EDS getting-started tutorial →</a></div>
$eds_content$,
  'AEM',
  'Mageshkumar Rajendiran',
  '2027-01-01T00:00:00+05:30',
  '2027-01-01T00:00:00+05:30',
  true
)
on conflict (slug) do update set
  title = excluded.title,
  description = excluded.description,
  content = excluded.content,
  category = excluded.category,
  author = excluded.author,
  updated_at = excluded.updated_at,
  published = excluded.published;
