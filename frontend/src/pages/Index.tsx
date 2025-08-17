import { useEffect, useRef } from 'react';
import heroImg from '@/assets/hero-competition.jpg';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Rocket, Shield, Timer } from 'lucide-react';

const Index = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--x', `${x}px`);
      el.style.setProperty('--y', `${y}px`);
    };
    el.addEventListener('mousemove', onMove);
    return () => el.removeEventListener('mousemove', onMove);
  }, []);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'CompeteCode',
    url: '/',
    description: 'Compete in coding contests, climb leaderboards, and practice challenges.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main>
        {/* Hero */}
        <section ref={heroRef} className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(700px circle at var(--x, 50%) var(--y, 20%), hsl(var(--primary) / 0.18), transparent 60%)',
            }}
          />
          <div className="container py-24 md:py-28 lg:py-32 grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6 animate-enter">
              <p className="inline-flex px-3 py-1 rounded-full border border-border text-xs md:text-sm text-muted-foreground glass">
                New: Weekly live contests and real-time leaderboards
              </p>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight">
                Code. Compete. Conquer.
              </h1>
              <p className="text-muted-foreground text-base md:text-lg max-w-prose">
                The arena for competitive programmers. Join live contests, battle on real problems,
                and climb the global ranks with a platform built for speed.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="hero" size="lg" asChild>
                  <a href="/contests">Take a Contest</a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="/problems">Explore Challenges</a>
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-6 pt-6 text-sm text-muted-foreground">
                <div>
                  <p className="font-semibold text-foreground">50k+</p>
                  Coders
                </div>
                <div>
                  <p className="font-semibold text-foreground">Weekly</p>
                  Live Contests
                </div>
                <div>
                  <p className="font-semibold text-foreground">Real-time</p>
                  Rankings
                </div>
              </div>
            </div>
            <aside className="relative animate-scale-in">
              <img
                src={heroImg}
                alt="Futuristic coding contest arena"
                className="rounded-xl border border-border w-full"
                loading="lazy"
              />
            </aside>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="container py-20 md:py-28">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="glass">
              <CardHeader>
                <Trophy className="text-primary" />
                <CardTitle className="mt-2 font-display">Live Leaderboards</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Track positions in real-time with precise tie-breakers and ratings.
              </CardContent>
            </Card>
            <Card className="glass">
              <CardHeader>
                <Timer className="text-primary" />
                <CardTitle className="mt-2 font-display">Timeboxed Rounds</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Fair, timed contests with instant feedback and detailed analytics.
              </CardContent>
            </Card>
            <Card className="glass">
              <CardHeader>
                <Shield className="text-primary" />
                <CardTitle className="mt-2 font-display">Anti-Cheat</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Robust protections for integrity and trusted competition results.
              </CardContent>
            </Card>
            <Card className="glass">
              <CardHeader>
                <Rocket className="text-primary" />
                <CardTitle className="mt-2 font-display">Blazing Fast</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Lightning-fast UI with keyboard-first navigation and autosave.
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Contests Showcase */}
        <section id="contests" className="container py-16 md:py-24">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-display text-2xl md:text-3xl">Upcoming Contests</h2>
            <a href="/contests" className="story-link text-sm text-muted-foreground">
              View all
            </a>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {['Algo Blitz', 'Data Derby', 'Graph Masters'].map((title, i) => (
              <Card key={i} className="glass hover-scale">
                <CardHeader>
                  <CardTitle className="font-display">{title}</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  <p>Starts in {2 + i} days • 2h • Rated</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section id="pricing" className="container py-20 md:py-28 text-center">
          <h2 className="font-display text-3xl md:text-4xl mb-4">Ready to enter the arena?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            Join thousands of competitive programmers leveling up every week.
          </p>
          <Button variant="hero" size="lg" asChild>
            <a href="/register">Create your account</a>
          </Button>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} CompeteCode. All rights reserved.
          </p>
          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
};

export default Index;
