function Footer() {
  return (
    <footer className="border-t border-border py-1">
      <div className="max-w-7xl mx-auto text-text p-2">
        <p className="text-xs text-text-help text-center">
          Made by{" "}
          <a
            href="https://www.mariosdev.me"
            target="_blank"
            rel="noopener noreferrer author"
            className="inline-flex items-center font-semibold underline decoration-border underline-offset-4 py-1.5 px-1 hover:text-text hover:decoration-current transition-colors duration-300 ease-linear"
          >
            Mario Mendoza
            <span className="sr-only">&apos;s portfolio (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
