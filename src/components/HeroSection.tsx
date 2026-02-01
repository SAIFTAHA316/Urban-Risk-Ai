import { ArrowDown, Brain, MapPin, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-background to-background" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent mb-8 animate-fade-in">
          <Brain className="w-4 h-4" />
          <span className="text-sm font-medium">Research Prototype</span>
        </div>

        {/* Title */}
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-slide-up">
          AI-Driven Early Risk Detection
          <span className="block mt-2 bg-gradient-to-r from-primary via-accent to-research-teal bg-clip-text text-transparent">
            for Informal Urban Infrastructure
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          A multimodal deep learning system combining satellite imagery, street-level photos, 
          civic complaints, and weather data to predict infrastructure risks in urban settlements.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 mb-12 animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-accent mb-1">
              <MapPin className="w-5 h-5" />
              <span className="font-display text-2xl font-bold">4</span>
            </div>
            <span className="text-sm text-muted-foreground">Data Modalities</span>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-accent mb-1">
              <Brain className="w-5 h-5" />
              <span className="font-display text-2xl font-bold">5</span>
            </div>
            <span className="text-sm text-muted-foreground">AI Models</span>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-accent mb-1">
              <AlertTriangle className="w-5 h-5" />
              <span className="font-display text-2xl font-bold">Real-time</span>
            </div>
            <span className="text-sm text-muted-foreground">Risk Scoring</span>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.6s" }}>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
            <a href="#architecture">Explore Architecture</a>
          </Button>
          <Button size="lg" variant="outline" className="border-border hover:bg-secondary">
            <a href="#heatmap">View Risk Map</a>
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#problem" className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowDown className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
};
