import React, { useEffect, useState } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { fetchPublishedPost, fetchPublishedPosts, isSupabaseConfigured } from "../lib/blogApi";
import "./BlogPage.css";

const fallbackPost = {
  title: "AEM Edge Delivery Services (EDS) Tutorial: From Installation to Production",
  description:
    "A practical AEM Edge Delivery Services tutorial covering project setup, local development, blocks, authoring, preview, publishing, Universal Editor and production deployment.",
};

function BlogIndex({ posts }) {
  return (
    <main className="blog-main">
      <div className="blog-kicker">TECHNOREAD · AEM</div>
      <h1>AEM Edge Delivery Services</h1>
      <p className="blog-index-lead">
        Practical tutorials for building, authoring, optimising and deploying modern AEM Edge Delivery Services websites.
      </p>

      {posts.length > 0 ? (
        posts.map((post) => (
          <a className="blog-card" href={"/blog/" + post.slug} key={post.id}>
            <span className="blog-card-tag">
              {post.category} · 12 min read
            </span>
            <h2>{post.title}</h2>
            <p>{post.description}</p>
            <span className="blog-read">Read tutorial →</span>
          </a>
        ))
      ) : (
        <div className="blog-callout">
          <strong>No published articles yet</strong>
          <p>
            Run the Supabase schema and seed script to publish the first
            Technoread AEM EDS tutorial.
          </p>
        </div>
      )}
    </main>
  );
}

function Article({ post }) {
  return (
    <article className="blog-article" dangerouslySetInnerHTML={{ __html: post.content }} />
  );
}

function LoadingState() {
  return (
    <main className="blog-main">
      <p className="blog-index-lead">Loading articles…</p>
    </main>
  );
}

function ErrorState() {
  return (
    <main className="blog-main">
      <div className="blog-callout">
        <strong>Unable to load the blog</strong>
        <p>
          Please check the Supabase configuration and confirm that the
          <code>blog_posts</code> table has been created with its public-read
          policy.
        </p>
      </div>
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
        <header className="blog-header">
          <a className="blog-brand" href="/">Technoread</a>
          <a className="blog-home" href="/">← Back to portfolio</a>
        </header>

        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState />
        ) : articleSlug ? (
          article ? (
            <Article post={article} />
          ) : (
            <ErrorState />
          )
        ) : (
          <BlogIndex posts={posts} />
        )}
      </div>
    </HelmetProvider>
  );
}
