import { useEffect, useRef } from 'react';
import heroImg from '@/assets/hero-competition.jpg';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Rocket, Shield, Timer, Sparkles, Brain, Code } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const features = [
  {
    icon: Trophy,
    title: 'Live Leaderboards',
    description:
      'Track your position in real-time. Our precise tie-breaking system and rating changes provide a fair and accurate reflection of your performance.',
  },
  {
    icon: Timer,
    title: 'Timeboxed Rounds',
    description:
      'Challenge yourself in time-limited contests with instant feedback on your submissions. Detailed analytics help you understand your strengths and weaknesses.',
  },
  {
    icon: Shield,
    title: 'Robust Anti-Cheat',
    description:
      'We maintain the integrity of our competitions with a multi-layered anti-cheat system, ensuring every result is trusted and every victory is earned.',
  },
  {
    icon: Rocket,
    title: 'Blazing Fast UI',
    description:
      'Our platform is built for speed, featuring lightning-fast page loads, keyboard-first navigation, and an intelligent autosave system for a seamless coding experience.',
  },
  {
    icon: Brain,
    title: 'Daily Challenges',
    description:
      "Sharpen your problem-solving skills with new, hand-picked challenges released every day. From easy warm-ups to complex algorithms, there's always something to learn.",
  },
  {
    icon: Code,
    title: 'Extensive Problem Library',
    description:
      'Dive into a curated collection of thousands of problems covering a wide range of topics, from data structures and algorithms to dynamic programming.',
  },
];

const upcomingContests = ['Algo Blitz', 'Data Derby', 'Graph Masters'];

const Index = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onMove = (e) => {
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
    name: 'CodeForge',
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
          <div className="container py-12 md:py-28 lg:py-20 grid lg:grid-cols-2 max-sm:gap-10 items-center">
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
                className="w-full"
                loading="lazy"
              />
            </aside>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="container py-20 md:py-28">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl leading-tight">
              Unlock Your Potential. Elevate Your Skills.
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
              CodeForge is more than just a platform—it's your training ground for becoming a
              top-tier programmer.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <Card key={i} className="glass group">
                  <CardHeader>
                    <div className="rounded-full p-2 w-fit bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-background">
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="mt-4 font-display">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground">{feature.description}</CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Contests Showcase */}
        <section id="contests" className="container py-16 md:py-24">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
            <div>
              <h2 className="font-display text-2xl md:text-3xl">Upcoming Contests</h2>
              <p className="text-muted-foreground">
                Never miss an event. Mark your calendar for the next live coding battle.
              </p>
            </div>
            <a
              href="/contests"
              className="story-link text-sm text-muted-foreground whitespace-nowrap"
            >
              View all
            </a>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingContests.map((title, i) => (
              <Card key={i} className="glass hover-scale group">
                <CardHeader>
                  <CardTitle className="font-display">{title}</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  <p>
                    <span className="font-semibold text-foreground">Starts in {2 + i} days</span> •
                    2h • Rated
                  </p>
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

      <Separator />

      <footer className="border-t border-border">
        <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} CodeForge. All rights reserved.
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
