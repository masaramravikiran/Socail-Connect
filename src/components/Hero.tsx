import heroImage from "@/assets/hero-socialconnect.jpg";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <header>
      <nav className="container mx-auto flex items-center justify-between py-6">
        <a href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold text-gradient-primary">SocialConnect</span>
        </a>
        <div className="flex items-center gap-3">
          <Button variant="outline">Sign In</Button>
          <Button variant="hero">Get Started</Button>
        </div>
      </nav>
      <main className="container mx-auto grid gap-10 px-4 pb-16 pt-6 md:grid-cols-2 md:items-center">
        <section className="space-y-6">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Connect, share, and discover with <span className="text-gradient-primary">SocialConnect</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-prose">
            Share posts with images, follow people you love, and enjoy a personalized feed with real-time notifications — built on a modern, secure stack.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" variant="hero">Create your account</Button>
            <Button size="lg" variant="outline">Explore features</Button>
          </div>
          <p className="text-sm text-muted-foreground">JWT auth · Profiles · Posts with images · Follows · Likes · Comments · Feed · Realtime notifications</p>
        </section>
        <aside className="relative">
          <img
            src={heroImage}
            alt="SocialConnect hero illustration showcasing social posts and connections"
            loading="eager"
            className="w-full rounded-lg shadow-elegant"
          />
        </aside>
      </main>
    </header>
  );
};

export default Hero;
