const NotFound = () => {
  return (
    <div className="min-h-screen bg-bg text-fg flex items-center justify-center px-6">
      <div className="max-w-md w-full border border-border bg-surface p-8 rounded-sm">
        <p className="font-mono text-xs text-muted">404</p>
        <h1 className="mt-2 text-xl font-semibold text-fg">Page not found</h1>
        <p className="mt-2 text-sm text-muted">
          The page you requested does not exist.
        </p>
        <a
          href="/"
          className="inline-block mt-6 text-sm text-accent hover:underline underline-offset-4"
        >
          Return home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
