import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t">
      <div className="container mx-auto px-6 py-10 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-primary/90 to-secondary/80" />
            <span className="font-semibold">AI Headshot Studio</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            LinkedIn-ready headshots with professional styling and lighting.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-medium mb-3">Product</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/upload" className="hover:text-foreground">Create</Link></li>
            <li><a href="#pricing" className="hover:text-foreground">Pricing</a></li>
            <li><a href="#faq" className="hover:text-foreground">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-foreground">About</a></li>
            <li><a href="#" className="hover:text-foreground">Blog</a></li>
            <li><a href="#" className="hover:text-foreground">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium mb-3">Resources</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="https://ai.google.dev/" target="_blank" rel="noreferrer" className="hover:text-foreground">Gemini API</a></li>
            <li><a href="#" className="hover:text-foreground">Docs</a></li>
            <li><a href="#" className="hover:text-foreground">Status</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto px-6 py-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} AI Headshot Studio. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
