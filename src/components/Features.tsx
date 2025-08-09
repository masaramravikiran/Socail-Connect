import { CheckCircle2, Shield, Bell, Image as ImageIcon, Users2, MessageSquare } from "lucide-react";

const features = [
  {
    title: "Authentication",
    description: "JWT-based login, register, logout, password reset & refresh tokens.",
    icon: Shield,
  },
  {
    title: "Profiles",
    description: "Bio, avatar, stats with followers/following and privacy settings.",
    icon: Users2,
  },
  {
    title: "Posts",
    description: "Create text posts with a single image and categories.",
    icon: ImageIcon,
  },
  {
    title: "Engagement",
    description: "Follow/unfollow, likes, and flat comments.",
    icon: CheckCircle2,
  },
  {
    title: "Personalized Feed",
    description: "Chronological feed from followed users with pagination.",
    icon: MessageSquare,
  },
  {
    title: "Realtime",
    description: "Supabase Realtime notifications for follows, likes, and comments.",
    icon: Bell,
  },
];

const Features = () => {
  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-semibold mb-10 text-center">Everything you need to build a social app</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ title, description, icon: Icon }) => (
          <article key={title} className="rounded-lg border bg-card p-6 shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-gradient-primary text-primary-foreground shadow-elegant">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-muted-foreground">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Features;
