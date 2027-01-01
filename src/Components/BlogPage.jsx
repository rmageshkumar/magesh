import React, { useEffect, useState } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Navbar from "./Navbar";
import { fetchPublishedPost, fetchPublishedPosts, isSupabaseConfigured } from "../lib/blogApi";
import "./BlogPage.css";

const fallbackPost = {
  title: "AEM Edge Delivery Services (EDS) Tutorial: From Installation to Production",
  description:
    "A practical AEM Edge Delivery Services tutorial covering project setup, local development, blocks, authoring, preview, publishing, Universal Editor and production deployment.",
};

function BlogIndex({ posts }) {
  return (
    <main className="blog-container">
      <section className="blog-hero">
        <span className="blog-eyebrow">TECHNOREAD · AEM</span>
        <h1>AEM Edge Delivery Services</h1>
        <p>
          Practical tutorials for building, authoring, optimising and deploying
          modern AEM Edge Delivery Services websites.
        </p>
      </section>

      <section className="blog-list" aria-label="Blog articles">
        {posts.length > 0 ? (
          posts.map((post) => (
            <a className="blog-card" href={"/blog/" + post.slug} key={post.id}>
              <div className="blog-card-top">
                <span>{post.category}</span>
                <span>12 min read</span>
              </div>
              <h2>{post.title}</h2>
              <p>{post.description}</p>
              <span className="blog-read">Read tutorial <span aria-hidden="true">→</span></span>
            </a>
          ))
        ) : (
          <div className="blog-callout">
            <strong>No published articles yet</strong>
            <p>Run the Supabase schema and seed script to publish the first Technoread AEM EDS tutorial.</p>
          </div>
        )}
      </section>
    </main>
  );
}

function Article({ post }) {
  return (
    <main className="blog-container">
      <article className="blog-article">
        <a className="blog-back" href="/blog">← All AEM tutorials</a>
        <div className="blog-article-content" dangerouslySetInnerHTML={{ __html: post.content }} />
        <a className="blog-back blog-back-bottom" href="/blog">← Back to all tutorials</a>
      </article>
    </main>
  );
}

function LoadingState() {
  return (
    <main className="blog-container">
      <section className="blog-panel blog-state">Loading articles…</section>
    </main>
  );
}

function ErrorState() {
  return (
    <main className="blog-container">
      <section className="blog-panel blog-state">
        <strong>Unable to load the blog</strong>
        <p>Please check the Supabase configuration and confirm that the <code>blog_posts</code> table is available.</p>
      </section>
    </main>
  );
}

export default function BlogPage() {
  const articleSlug = window.location.pathname.startsWith("/blog/")
    ? window.location.pathname.replace("/blog/", "").replace(/\/$/, "")
    : null;
  const [posts, setPosts] = useState([]);
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadBlog() {
      if (!isSupabaseConfigured) {
        setError(true);
        setLoading(false);
        return;
      }

      try {
        if (articleSlug) {
          const post = await fetchPublishedPost(articleSlug);
          if (!cancelled) setArticle(post);
        } else {
          const publishedPosts = await fetchPublishedPosts();
          if (!cancelled) setPosts(publishedPosts);
        }
      } catch (loadError) {
        console.error(loadError);
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadBlog();

    return () => {
      cancelled = true;
    };
  }, [articleSlug]);

  const pageTitle = article?.title || (articleSlug ? fallbackPost.title : "AEM EDS Tutorials | Technoread");
  const pageDescription = article?.description || fallbackPost.description;
  const canonicalPath = articleSlug ? "/blog/" + articleSlug : "/blog";

  return (
    <HelmetProvider>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={"https://technoread.net" + canonicalPath} />
      </Helmet>

      <div className="blog-shell">
        <Navbar />
        <div className="blog-top-space" />
        {loading ? <LoadingState /> : error ? <ErrorState /> : articleSlug ? (article ? <Article post={article} /> : <ErrorState />) : <BlogIndex posts={posts} />}
      </div>
    </HelmetProvider>
  );
}
