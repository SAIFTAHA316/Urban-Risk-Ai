import { 
  Users, 
  AlertTriangle, 
  TrendingDown, 
  Clock, 
  Target,
  Award,
  Globe,
  HeartPulse
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const impactMetrics = [
  {
    icon: AlertTriangle,
    value: "40-60%",
    label: "Earlier Risk Detection",
    description: "Potential reduction in response time compared to traditional methods",
  },
  {
    icon: Users,
    value: "1B+",
    label: "People at Risk Globally",
    description: "Living in informal settlements that could benefit from this technology",
  },
  {
    icon: TrendingDown,
    value: "30%",
    label: "Projected Incident Reduction",
    description: "Estimated decrease in infrastructure-related incidents with early warning",
  },
  {
    icon: Clock,
    value: "Real-time",
    label: "Continuous Monitoring",
    description: "24/7 automated surveillance versus periodic manual inspections",
  },
];

const researchGoals = [
  {
    icon: Target,
    title: "Predictive Precision",
    description: "Achieve high accuracy in identifying high-risk zones before incidents occur, enabling proactive intervention rather than reactive response.",
  },
  {
    icon: Globe,
    title: "Global Scalability",
    description: "Design a system that can be adapted to informal settlements worldwide, regardless of regional differences in infrastructure and reporting.",
  },
  {
    icon: Award,
    title: "Research Contribution",
    description: "Advance the field of multimodal AI for urban safety, providing open frameworks and methodologies for future researchers.",
  },
  {
    icon: HeartPulse,
    title: "Humanitarian Impact",
    description: "Ultimately save lives and improve living conditions for vulnerable communities through technology-driven early warning systems.",
  },
];

export const ImpactSection = () => {
  return (
    <section id="impact" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-sm font-medium text-accent bg-accent/10 rounded-full mb-4">
            Research Impact
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Why This Matters
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our research aims to transform how cities protect their most vulnerable residents 
            through AI-driven infrastructure monitoring and early risk detection.
          </p>
        </div>

        {/* Impact Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {impactMetrics.map((metric, index) => (
            <Card key={index} className="border-border/50 text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-8 pb-6">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <metric.icon className="w-7 h-7 text-accent" />
                </div>
                <div className="font-display text-3xl font-bold text-foreground mb-1">
                  {metric.value}
                </div>
                <div className="font-medium text-foreground mb-2">{metric.label}</div>
                <p className="text-sm text-muted-foreground">{metric.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Research Goals */}
        <div className="bg-gradient-to-br from-primary/5 via-accent/5 to-transparent rounded-2xl p-8 lg:p-12">
          <h3 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
            Research Objectives
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {researchGoals.map((goal, index) => (
              <div 
                key={index}
                className="flex gap-4 p-6 bg-card rounded-xl border border-border/50 hover:border-accent/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <goal.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-foreground mb-2">{goal.title}</h4>
                  <p className="text-sm text-muted-foreground">{goal.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quote/Statement */}
        <div className="mt-16 text-center max-w-4xl mx-auto">
          <blockquote className="relative">
            <div className="text-6xl text-accent/20 absolute -top-4 -left-4">"</div>
            <p className="text-xl md:text-2xl text-foreground/80 italic font-light leading-relaxed">
              By combining satellite imagery, street-level observations, citizen reports, and environmental sensors, 
              we can create a comprehensive understanding of urban infrastructure health that was previously impossible.
            </p>
            <div className="text-6xl text-accent/20 absolute -bottom-8 -right-4 rotate-180">"</div>
          </blockquote>
          <p className="mt-8 text-muted-foreground font-medium">— Research Vision Statement</p>
        </div>
      </div>
    </section>
  );
};
