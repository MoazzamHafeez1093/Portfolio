import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground px-4">
      <div className="text-center max-w-md p-8 rounded-2xl border border-border/60 bg-card/50 backdrop-blur-md shadow-elegant">
        <h1 className="mb-3 text-6xl font-bold gradient-text">404</h1>
        <p className="mb-6 text-lg text-muted-foreground">Oops! The page you&apos;re looking for doesn&apos;t exist.</p>
        <Button variant="hero" asChild>
          <a href="/">Return to Home</a>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
