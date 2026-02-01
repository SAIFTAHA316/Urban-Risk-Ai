import { Github, Mail, ExternalLink } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <span className="font-display font-bold text-lg text-accent-foreground">AI</span>
              </div>
              <span className="font-display font-semibold text-lg">Urban Risk AI</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              A research prototype demonstrating multimodal AI for early risk detection 
              in informal urban infrastructure. Built for academic research and demonstration purposes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: "#problem", label: "Problem Statement" },
                { href: "#architecture", label: "System Architecture" },
                { href: "#heatmap", label: "Risk Heatmap Demo" },
                { href: "#how-it-works", label: "How It Works" },
                { href: "#impact", label: "Research Impact" },
                { href: "#future", label: "Future Work" },
              ].map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Research */}
          <div>
            <h4 className="font-display font-semibold mb-4">Research</h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="#"
                  className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View on GitHub
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a 
                  href="#"
                  className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Contact Research Team
                </a>
              </li>
            </ul>

            <div className="mt-6 pt-6 border-t border-primary-foreground/20">
              <p className="text-xs text-primary-foreground/50">
                Technology Stack
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {["PyTorch", "CNN", "LSTM", "React", "TypeScript"].map((tech) => (
                  <span 
                    key={tech}
                    className="text-xs px-2 py-1 bg-primary-foreground/10 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/50">
            © 2025 Urban Risk AI Research Project. For academic purposes only.
          </p>
          <p className="text-sm text-primary-foreground/50">
            Built with simulated data for demonstration.
          </p>
        </div>
      </div>
    </footer>
  );
};
