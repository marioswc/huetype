import { useEffect } from "react";

function NotFoundPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "404 — Page Not Found | HueType";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <>
      <meta name="robots" content="noindex" />
      <main>
        <section className="flex flex-1 items-center justify-center px-6 py-16">
          <div className="w-full max-w-md flex flex-col items-center">
            <p
              aria-hidden="true"
              className="font-display text-8xl sm:text-[7.5rem] font-extrabold leading-none tracking-tight text-border/65 select-none"
            >
              404
            </p>
            <h1 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-text">
              <span className="sr-only">Error 404: </span>
              Contrast 1:1
            </h1>
            <p className="mt-3 text-base leading-relaxed text-text-secondary text-pretty text-center">
              You can&rsquo;t see this page because it doesn&rsquo;t exist.
              Check the address or go back to the checker.
            </p>
            <a
              href="/"
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-action px-5 py-3 text-sm font-semibold text-bg hover:bg-action-hover transition-colors duration-200"
            >
              Go to the checker
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

export default NotFoundPage;
