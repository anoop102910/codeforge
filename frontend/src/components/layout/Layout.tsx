import { Link, Outlet } from 'react-router-dom';
import { Button } from '../ui/button';

export const Layout = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <nav className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-primary" aria-hidden />
            <span className="font-display text-lg">CodeCraft</span>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <Link to="#features" className="story-link">
              Features
            </Link>
            <Link to="/problems" className="story-link">
              Problems
            </Link>
            <Link to="/contests" className="story-link">
              Contests
            </Link>
            <Link to="/profile" className="story-link">
              Profile
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="hidden sm:inline-flex" asChild>
              <Link to="/login">Sign in</Link>
            </Button>
            <Button variant="hero" asChild>
              <Link to="/register">Get Started</Link>
            </Button>
          </div>
        </nav>
      </header>
      <Outlet />
    </div>
  );
};
