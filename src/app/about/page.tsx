import { PageHeader } from "@/components/shared/page-header";

const familyMembers = [
  {
    name: "Abass Sesay",
    role: "Father",
    bio: "The patriarch of the Sesay family. A man of wisdom, strength, and unwavering dedication to his family.",
    image: "/images/abass.jpg",
  },
  {
    name: "Adama Binturabi Sesay",
    role: "Mother",
    bio: "The heart of the family. Her warmth, love, and resilience hold everything together.",
    image: "/images/adama.jpg",
  },
  {
    name: "Ayah Mayillah Sesay",
    role: "Son",
    bio: "Carrying the family legacy forward with pride and purpose.",
    image: "/images/ayah.jpg",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          accent="About Us"
          title="Meet the Sesay Family"
          description="A family rooted in love, heritage, and the enduring bonds that connect us across generations."
        />

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {familyMembers.map((member) => (
            <div
              key={member.name}
              className="group relative overflow-hidden rounded-2xl bg-background-mid border border-border hover:border-primary/30 transition-all duration-300"
            >
              {/* Photo placeholder */}
              <div className="aspect-[3/4] bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                <span className="text-6xl font-extrabold text-primary/20">
                  {member.name[0]}
                </span>
              </div>
              <div className="p-6">
                <p className="text-primary text-xs font-medium uppercase tracking-widest mb-1">
                  {member.role}
                </p>
                <h3 className="text-xl font-bold text-text-primary mb-3">{member.name}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Family Values Section */}
        <div className="mt-24 text-center">
          <p className="text-primary text-sm font-medium uppercase tracking-widest mb-3">
            Our Values
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text-primary mb-12">
            What We Stand For
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Heritage",
                description: "We honor where we come from and carry our ancestors' legacy with pride.",
              },
              {
                title: "Unity",
                description: "Our strength lies in our bond. We stand together through every season of life.",
              },
              {
                title: "Love",
                description: "Love is the foundation of everything we do and everything we are.",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="p-8 rounded-xl bg-background-mid/50 border border-border"
              >
                <h3 className="text-xl font-bold text-text-primary mb-3">{value.title}</h3>
                <p className="text-text-secondary">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
