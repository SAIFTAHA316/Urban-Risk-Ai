import { Zap, Droplets, Flame, Building2, AlertOctagon, Construction } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const risks = [
  {
    icon: Zap,
    title: "Illegal Electrical Wiring",
    description: "Unregulated electrical connections causing short circuits, electrocution hazards, and fire risks in densely populated areas.",
    severity: "critical",
    stats: "43% of settlements affected",
  },
  {
    icon: Droplets,
    title: "Water Leakage & Contamination",
    description: "Broken pipes and improper water infrastructure leading to waterborne diseases and structural damage.",
    severity: "high",
    stats: "67% report water issues",
  },
  {
    icon: Building2,
    title: "Sewage & Drainage Failures",
    description: "Inadequate sewage systems causing flooding, disease outbreaks, and environmental contamination.",
    severity: "high",
    stats: "52% lack proper drainage",
  },
  {
    icon: Flame,
    title: "Fire Hazards",
    description: "Combustible materials, narrow pathways, and lack of fire safety infrastructure creating extreme fire risks.",
    severity: "critical",
    stats: "3x higher fire incidents",
  },
  {
    icon: Construction,
    title: "Structural Instability",
    description: "Substandard construction materials and methods leading to building collapses, especially during weather events.",
    severity: "medium",
    stats: "28% structurally vulnerable",
  },
  {
    icon: AlertOctagon,
    title: "Combined Risk Cascades",
    description: "Multiple infrastructure failures triggering chain reactions—electrical fires from water damage, collapses from flooding.",
    severity: "critical",
    stats: "Risk multiplier effect",
  },
];

const severityColors = {
  critical: "border-risk-critical/50 bg-risk-critical/5",
  high: "border-risk-high/50 bg-risk-high/5",
  medium: "border-risk-medium/50 bg-risk-medium/5",
};

const severityBadge = {
  critical: "bg-risk-critical/10 text-risk-critical border-risk-critical/30",
  high: "bg-risk-high/10 text-risk-high border-risk-high/30",
  medium: "bg-risk-medium/10 text-risk-medium border-risk-medium/30",
};

export const ProblemSection = () => {
  return (
    <section id="problem" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-sm font-medium text-accent bg-accent/10 rounded-full mb-4">
            The Challenge
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Infrastructure Risks in Informal Settlements
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Over 1 billion people worldwide live in informal urban settlements facing critical infrastructure 
            vulnerabilities. Traditional monitoring methods fail to scale, leaving communities at risk.
          </p>
        </div>

        {/* Risk Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {risks.map((risk, index) => (
            <Card 
              key={index} 
              className={`border-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${severityColors[risk.severity as keyof typeof severityColors]}`}
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="p-2 rounded-lg bg-background shadow-sm">
                    <risk.icon className="w-6 h-6 text-foreground" />
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full border ${severityBadge[risk.severity as keyof typeof severityBadge]}`}>
                    {risk.severity}
                  </span>
                </div>
                <CardTitle className="font-display text-lg">{risk.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {risk.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm font-medium text-foreground/80">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  {risk.stats}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">
            Our AI system addresses these challenges through multimodal data fusion and predictive analytics.
          </p>
          <a 
            href="#architecture" 
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-medium transition-colors"
          >
            See how our system works →
          </a>
        </div>
      </div>
    </section>
  );
};
