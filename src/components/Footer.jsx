export default function Footer() {
  return (
    <footer className="py-8 border-t border-border bg-background">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} Ankit Saini. All rights reserved.
        </p>
        <div className="text-muted-foreground text-sm flex items-center gap-1">
          Built with <span className="text-red-500 mx-1">❤️</span> using Next.js & Tailwind CSS
        </div>
      </div>
    </footer>
  );
}
