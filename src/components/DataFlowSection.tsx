import { Satellite, Camera, FileText, CloudRain, ArrowRight, Layers, Brain, Map } from "lucide-react";

const flowSteps = [
  {
    icon: Satellite,
    color: "bg-viz-satellite",
    title: "Satellite Data",
    description: "128×128 RGB imagery from urban areas processed through CNN encoder",
  },
  {
    icon: Camera,
    color: "bg-viz-street",
    title: "Street Photos",
    description: "Ground-level images capturing infrastructure details via CNN analysis",
  },
  {
    icon: FileText,
    color: "bg-viz-text",
    title: "Text Reports",
    description: "Civic complaints tokenized and processed through LSTM network",
  },
  {
    icon: CloudRain,
    color: "bg-viz-weather",
    title: "Sensor Data",
    description: "24-hour time series from IoT devices analyzed by temporal models",
  },
];

export const DataFlowSection = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-sm font-medium text-accent bg-accent/10 rounded-full mb-4">
            Data Pipeline
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Multimodal Data Flow
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Four diverse data streams converge through specialized processing pipelines 
            into a unified risk assessment framework.
          </p>
        </div>

        {/* Flow Diagram */}
        <div className="relative">
          {/* Input Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {flowSteps.map((step, index) => (
              <div 
                key={index}
                className="relative group"
              >
                <div className="bg-card rounded-xl border border-border/50 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className={`w-14 h-14 rounded-xl ${step.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
                
                {/* Connection Arrow (hidden on last item and mobile) */}
                {index < 3 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Central Flow Indicator */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
            <div className="flex items-center gap-3 px-6 py-3 bg-card rounded-full border border-border shadow-sm">
              <Layers className="w-5 h-5 text-accent" />
              <span className="font-medium text-sm">Feature Concatenation</span>
              <span className="font-mono text-xs text-muted-foreground">(448 dimensions)</span>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
          </div>

          {/* Output Row */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="flex items-center gap-4 bg-card rounded-xl border border-border/50 p-6 shadow-md">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-viz-fusion flex items-center justify-center">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground">Fusion Network</h3>
                <p className="text-sm text-muted-foreground">Deep neural network integration</p>
              </div>
            </div>

            <ArrowRight className="w-8 h-8 text-accent hidden md:block" />

            <div className="flex items-center gap-4 bg-card rounded-xl border border-border/50 p-6 shadow-md">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-research-navy flex items-center justify-center">
                <Map className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground">Risk Heatmap</h3>
                <p className="text-sm text-muted-foreground">Zone-level risk scores (0-1)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Data Volume Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Image Resolution", value: "128×128 px" },
            { label: "Text Sequence", value: "50 tokens" },
            { label: "Time Series", value: "24 hours" },
            { label: "Final Embedding", value: "448 dims" },
          ].map((stat, index) => (
            <div key={index} className="text-center p-4 bg-card rounded-lg border border-border/50">
              <div className="font-mono font-bold text-xl text-accent mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
