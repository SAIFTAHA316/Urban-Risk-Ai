import { 
  Database, 
  Satellite, 
  Smartphone, 
  Building2, 
  Cpu,
  ArrowRight,
  CheckCircle2,
  Circle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const futurePhases = [
  {
    phase: "Phase 1",
    title: "Real Satellite Data Integration",
    status: "next",
    icon: Satellite,
    items: [
      "Partner with Sentinel-2 or commercial providers",
      "Implement real-time satellite image ingestion",
      "Train models on actual settlement imagery",
      "Validate against historical incident data",
    ],
  },
  {
    phase: "Phase 2",
    title: "Ground Truth Collection",
    status: "planned",
    icon: Smartphone,
    items: [
      "Deploy mobile app for field workers",
      "Crowdsource street-level imagery",
      "Integrate citizen complaint systems",
      "Build labeled training datasets",
    ],
  },
  {
    phase: "Phase 3",
    title: "IoT Sensor Network",
    status: "planned",
    icon: Cpu,
    items: [
      "Deploy environmental sensors in pilot areas",
      "Real-time weather and condition monitoring",
      "Edge computing for local processing",
      "Integrate with city infrastructure systems",
    ],
  },
  {
    phase: "Phase 4",
    title: "Municipal Deployment",
    status: "future",
    icon: Building2,
    items: [
      "Partner with city governments",
      "Integrate with emergency response systems",
      "Dashboard for urban planners",
      "Policy recommendations engine",
    ],
  },
];

const statusStyles = {
  next: "bg-accent text-accent-foreground",
  planned: "bg-secondary text-secondary-foreground",
  future: "bg-muted text-muted-foreground",
};

export const FutureWorkSection = () => {
  return (
    <section id="future" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-sm font-medium text-accent bg-accent/10 rounded-full mb-4">
            Roadmap
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Future: Real Data Integration
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            This prototype demonstrates our multimodal AI approach using simulated data. 
            Here's our roadmap to deploying with real-world data sources and partnerships.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-border">
            <div className="absolute left-0 top-0 h-full w-1/4 bg-gradient-to-r from-accent to-accent/50" />
          </div>

          {/* Phase Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {futurePhases.map((phase, index) => (
              <Card key={index} className="border-border/50 relative hover:shadow-lg transition-shadow">
                {/* Timeline Dot */}
                <div className="hidden lg:flex absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full border-4 border-background items-center justify-center z-10"
                  style={{ 
                    backgroundColor: phase.status === 'next' ? 'hsl(var(--accent))' : 
                                    phase.status === 'planned' ? 'hsl(var(--muted-foreground))' : 
                                    'hsl(var(--border))' 
                  }}
                >
                </div>

                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-bold px-2 py-1 rounded ${statusStyles[phase.status as keyof typeof statusStyles]}`}>
                      {phase.phase}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                      <phase.icon className="w-5 h-5 text-foreground" />
                    </div>
                  </div>
                  <CardTitle className="font-display text-lg">{phase.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {phase.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-2 text-sm">
                        {phase.status === 'next' ? (
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                        )}
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Data Sources */}
        <div className="mt-16">
          <h3 className="font-display text-xl font-bold text-foreground mb-6 text-center">
            Target Data Sources
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: "Sentinel-2", type: "Satellite" },
              { name: "Google Street View", type: "Street" },
              { name: "Open311", type: "Complaints" },
              { name: "OpenWeather", type: "Weather" },
              { name: "Municipal APIs", type: "Government" },
              { name: "IoT Networks", type: "Sensors" },
            ].map((source, index) => (
              <div 
                key={index}
                className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border/50 text-sm"
              >
                <Database className="w-4 h-4 text-accent" />
                <span className="font-medium text-foreground">{source.name}</span>
                <span className="text-muted-foreground">({source.type})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="inline-block border-accent/30 bg-accent/5">
            <CardContent className="p-8">
              <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                Interested in Collaboration?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-lg">
                We're seeking partnerships with municipalities, NGOs, and research institutions 
                to deploy and validate this system with real-world data.
              </p>
              <div className="flex items-center justify-center gap-2 text-accent font-medium">
                <span>Contact the Research Team</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
