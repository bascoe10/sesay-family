import Link from "next/link";
import { TreePine, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background-deep">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <TreePine className="h-5 w-5 text-primary" />
            <span className="text-lg font-bold text-text-primary">Sesay Family</span>
          </Link>
          <p className="text-text-muted text-sm text-center max-w-md">
            Celebrating our heritage, preserving our history, and building our future together.
          </p>
          <div className="flex items-center gap-1 text-text-muted text-xs">
            <span>Made with</span>
            <Heart className="h-3 w-3 text-red-400 fill-red-400" />
            <span>by the Sesay family</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
