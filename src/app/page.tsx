import Link from "next/link";
import { TreePine, Clock, Camera, Users, ArrowRight } from "lucide-react";
import { CompactTree } from "@/components/tree/compact-tree";
import { PageHeader } from "@/components/shared/page-header";

const features = [
  {
    icon: TreePine,
    title: "Family Tree",
    description: "Explore 60+ family members across 5+ generations",
    href: "/tree",
  },
  {
    icon: Clock,
    title: "Timeline",
    description: "Walk through our family's key milestones and memories",
    href: "/timeline",
  },
  {
    icon: Camera,
    title: "Gallery",
    description: "Share and relive our favorite family moments",
    href: "/private/gallery",
  },
  {
    icon: Users,
    title: "About Us",
    description: "Meet the Sesay family — Abass, Adama, and Ayah",
    href: "/about",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="text-center">
            <p className="text-primary text-sm font-medium uppercase tracking-[0.2em] mb-4">
              Our Heritage, Our Story
            </p>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-text-primary mb-6">
              The{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Sesay
              </span>{" "}
              Family
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-10">
              Celebrating our heritage, preserving our history, and building our future together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/tree"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all"
              >
                Explore Our Tree
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg border border-border text-text-primary font-medium hover:bg-white/5 transition-all"
              >
                Meet the Family
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Family Members", value: "60+" },
            { label: "Generations", value: "5+" },
            { label: "Countries", value: "3" },
            { label: "Years of History", value: "100+" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl bg-background-mid/50 border border-border"
            >
              <p className="text-3xl font-extrabold text-primary mb-1">{stat.value}</p>
              <p className="text-text-muted text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Compact Family Tree */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <p className="text-primary text-sm font-medium uppercase tracking-widest mb-3">
            Meet the Family
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text-primary">
            The Immediate Family
          </h2>
        </div>
        <CompactTree />
        <div className="text-center mt-8">
          <Link
            href="/tree"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
          >
            View Full Family Tree
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.href}
                href={feature.href}
                className="group p-6 rounded-xl bg-background-mid/50 border border-border hover:border-primary/30 transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2">{feature.title}</h3>
                <p className="text-text-secondary text-sm">{feature.description}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
