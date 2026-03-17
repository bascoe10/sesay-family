"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { getAllContent, type ContentMeta } from "@/lib/mdx";
import { ChefHat, Search } from "lucide-react";

// Note: This needs to be a server component for MDX, but we want search.
// For simplicity, we'll use client component with pre-loaded data.
// In production, consider a hybrid approach.

const categories = ["All", "Breakfast", "Lunch", "Dinner", "Dessert", "Tradition"];

export default function RecipesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  // In real usage, recipes would be passed as props from a server component
  // For now, show a placeholder
  const recipes: ContentMeta[] = [];

  const filtered = recipes.filter((r) => {
    const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || r.category === activeCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          accent="Recipes & Traditions"
          title="Family Kitchen"
          description="The dishes that bring us together and the traditions we're building."
        />

        {/* Search and filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search recipes..."
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-background-mid border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-background-mid border border-border text-text-secondary hover:text-text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <ChefHat className="h-12 w-12 text-text-muted mx-auto mb-4" />
            <p className="text-text-secondary">
              {recipes.length === 0
                ? "No recipes yet. Add MDX files to content/recipes/ to get started!"
                : "No recipes match your search."}
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((recipe) => (
              <div
                key={recipe.slug}
                className="p-6 rounded-xl bg-background-mid/50 border border-border hover:border-primary/30 transition-all duration-300"
              >
                <span className="text-primary text-xs font-medium uppercase tracking-widest">
                  {recipe.category || "Recipe"}
                </span>
                <h3 className="text-lg font-bold text-text-primary mt-2">{recipe.title}</h3>
                {recipe.description && (
                  <p className="text-text-secondary text-sm mt-2">{recipe.description}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
