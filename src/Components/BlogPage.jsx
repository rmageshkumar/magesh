import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import "./BlogPage.css";

const post = {
  slug: "aem-eds-tutorial-from-installation-to-production",
  title: "AEM Edge Delivery Services (EDS) Tutorial: From Installation to Production",
  description: "A practical AEM Edge Delivery Services tutorial covering project setup, local development, blocks, authoring, preview, publishing, Universal Editor and production deployment.",
};

function Code({ text }) {
  return <pre className="blog-code"><code>{text}</code></pre>;
}

function Article() {
  return (
    <article className="blog-article">
      <div className="blog-kicker">AEM · 12 min read</div>
      <h1>{post.title}</h1>
      <p className="blog-lead">{post.description}</p>
      <div className="blog-meta">Published January 1, 2027 · Mageshkumar Rajendiran</div>

      <div className="blog-toc">
        <strong>In this guide</strong>
        <a href="#what-is-eds">What is AEM EDS?</a>
        <a href="#architecture">Architecture</a>
        <a href="#prerequisites">Prerequisites</a>
        <a href="#project">Create the project</a>
        <a href="#local">Local development</a>
        <a href="#blocks">Build a block</a>
        <a href="#authoring">Authoring and preview</a>
        <a href="#production">Production and next steps</a>
      </div>

      <h2 id="what-is-eds">What is AEM Edge Delivery Services?</h2>
      <p>Adobe Experience Manager Edge Delivery Services (EDS) is a modern delivery architecture for building fast, content-rich websites. It is designed around edge delivery and a lightweight web development model.</p>
      <p>The frontend uses familiar technologies such as HTML, CSS and JavaScript. Content can be authored through supported document-based workflows or through AEM authoring experiences such as Universal Editor.</p>

      <h2 id="architecture">AEM EDS architecture</h2>
      <p>A simplified production flow looks like this:</p>
      <Code text={"Authoring\n   ↓\nContent source / AEM\n   ↓\nEDS / Edge delivery\n   ↓\nCDN / Edge\n   ↓\nBrowser\n\nDeveloper workflow\n   ↓\nGitHub repository\n   ↓\nLocal development\n   ↓\nPreview\n   ↓\nProduction"} />
      <p>One of the biggest differences from traditional AEM is that the frontend project becomes a first-class part of the delivery architecture. Blocks, styles, JavaScript and project configuration live in Git.</p>

      <h2 id="prerequisites">Prerequisites</h2>
      <ul>
        <li>GitHub account and an EDS project repository</li>
        <li>Node.js and npm</li>
        <li>Git</li>
        <li>An Adobe environment when using AEM authoring or Universal Editor</li>
        <li>Basic HTML, CSS and JavaScript knowledge</li>
      </ul>

      <h2 id="project">Create your first EDS project</h2>
      <p>Start with Adobe's current EDS boilerplate rather than creating the project structure manually. The boilerplate gives you conventions for blocks, scripts, styles and development tooling.</p>
      <Code text={"git clone <your-repository-url>\ncd <your-project>\nnpm install"} />

      <h2 id="local">Run EDS locally</h2>
      <p>Install the Adobe AEM CLI if it is not already available:</p>
      <Code text={"npm install -g @adobe/aem-cli\naem up"} />
      <p>The local development server normally runs on <code>http://localhost:3000</code>. This gives you a fast feedback loop while developing blocks and styling.</p>

      <h2 id="blocks">Build your first block</h2>
      <p>Blocks are one of the most important EDS concepts. A block normally has a JavaScript file for decoration and a CSS file for presentation.</p>
      <Code text={"blocks/\n  hero/\n    hero.js\n    hero.css\n\n  cards/\n    cards.js\n    cards.css"} />
      <p>For a simple block, the JavaScript entry point can follow this pattern:</p>
      <Code text={"export default function decorate(block) {\n  const rows = [...block.children];\n  rows.forEach((row) => row.classList.add('hero-row'));\n}"} />

      <h2 id="authoring">Authoring, preview and publishing</h2>
      <p>EDS separates content authoring from frontend implementation. Depending on the project setup, authors can work with document-based content or with AEM and Universal Editor.</p>
      <p>This separation is useful for enterprise teams: authors can update content without requiring a frontend deployment, while developers evolve blocks and site behaviour through Git.</p>

      <h2 id="production">Production deployment</h2>
      <p>A production EDS implementation should include more than simply getting a page to render. Before launch, validate responsive behaviour, accessibility, metadata, canonical URLs, redirects, analytics, performance and error handling.</p>
      <ul>
        <li>Repository and branch strategy established</li>
        <li>Preview workflow verified</li>
        <li>Production domain configured</li>
        <li>SEO metadata and canonical URLs verified</li>
        <li>Sitemap and robots rules verified</li>
        <li>Analytics and consent requirements verified</li>
        <li>Core Web Vitals and mobile performance tested</li>
        <li>404 and redirect behaviour tested</li>
      </ul>

      <h2>Where Universal Editor fits</h2>
      <p>For modern AEM projects, Universal Editor is an important part of the learning path. It allows authors to edit structured content in a visual experience while the frontend remains an EDS implementation.</p>

      <h2>Traditional AEM vs EDS</h2>
      <div className="blog-table-wrap">
        <table>
          <thead><tr><th>Area</th><th>Traditional AEM</th><th>EDS</th></tr></thead>
          <tbody>
            <tr><td>Frontend</td><td>HTL/components + clientlibs</td><td>Web-first HTML/CSS/JS blocks</td></tr>
            <tr><td>Delivery</td><td>Publish + Dispatcher + CDN</td><td>Edge delivery + CDN</td></tr>
            <tr><td>Development</td><td>AEM SDK/project build</td><td>Git + local web development</td></tr>
            <tr><td>Authoring</td><td>AEM Sites authoring</td><td>Document-based and/or Universal Editor</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Next in this series</h2>
      <p>This is the first article in the Technoread AEM EDS series. Next we will build a real project step by step: project structure, custom blocks, Universal Editor, forms, API integration, SEO, performance, CI/CD and production deployment.</p>

      <div className="blog-callout">
        <strong>Official Adobe documentation</strong>
        <p>Always cross-check implementation details against Adobe's current Edge Delivery Services documentation because the tooling and authoring capabilities continue to evolve.</p>
        <a href="https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/build/tutorial" target="_blank" rel="noreferrer">Read Adobe's current EDS getting-started tutorial →</a>
      </div>
    </article>
  );
}

function BlogIndex() {
  return (
    <main className="blog-main">
      <div className="blog-kicker">TECHNOREAD · AEM</div>
      <h1>AEM Edge Delivery Services</h1>
      <p className="blog-index-lead">Practical tutorials for building, authoring, optimising and deploying modern AEM Edge Delivery Services websites.</p>
      <a className="blog-card" href={"/blog/" + post.slug}>
        <span className="blog-card-tag">AEM · 12 min read</span>
        <h2>{post.title}</h2>
        <p>{post.description}</p>
        <span className="blog-read">Read tutorial →</span>
      </a>
    </main>
  );
}

export default function BlogPage() {
  const isArticle = window.location.pathname === "/blog/" + post.slug;
  return (
    <HelmetProvider>
      <Helmet>
        <title>{isArticle ? post.title : "AEM EDS Tutorials | Technoread"}</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href={"https://technoread.net" + window.location.pathname} />
      </Helmet>
      <div className="blog-shell">
        <header className="blog-header">
          <a className="blog-brand" href="/">Technoread</a>
          <a className="blog-home" href="/">← Back to portfolio</a>
        </header>
        {isArticle ? <Article /> : <BlogIndex />}
      </div>
    </HelmetProvider>
  );
}
