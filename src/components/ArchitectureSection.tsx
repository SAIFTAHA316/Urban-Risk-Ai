import { Satellite, Camera, FileText, CloudRain, Brain, Map, ArrowRight, ArrowDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const dataInputs = [
  {
    icon: Satellite,
    title: "Satellite Imagery",
    description: "High-resolution aerial imagery capturing settlement patterns, density, and structural features",
    color: "bg-viz-satellite",
    model: "CNN (ResNet)",
    output: "128-dim embedding",
  },
  {
    icon: Camera,
    title: "Street Imagery",
    description: "Ground-level photos showing infrastructure conditions, hazards, and environmental context",
    color: "bg-viz-street",
    model: "CNN (VGG)",
    output: "128-dim embedding",
  },
  {
    icon: FileText,
    title: "Civic Complaints",
    description: "Text data from citizen reports describing infrastructure issues and safety concerns",
    color: "bg-viz-text",
    model: "LSTM + Embedding",
    output: "128-dim embedding",
  },
  {
    icon: CloudRain,
    title: "Weather & Sensors",
    description: "Time-series data from IoT sensors measuring temperature, humidity, rainfall, and more",
    color: "bg-viz-weather",
    model: "LSTM/MLP",
    output: "64-dim embedding",
  },
];

export const ArchitectureSection = () => {
  return (
    <section id="architecture" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-sm font-medium text-accent bg-accent/10 rounded-full mb-4">
            System Architecture
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Multimodal AI Pipeline
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our system processes four distinct data modalities through specialized neural networks, 
            then fuses their representations for comprehensive risk assessment.
          </p>
        </div>

        {/* Architecture Diagram */}
        <div className="relative">
          {/* Data Inputs Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {dataInputs.map((input, index) => (
              <Card key={index} className="border-2 border-border/50 hover:border-border transition-colors">
                <CardHeader className="pb-3">
                  <div className={`w-12 h-12 rounded-xl ${input.color} flex items-center justify-center mb-3`}>
                    <input.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="font-display text-lg">{input.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{input.description}</p>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between bg-secondary/50 rounded-md px-3 py-2">
                      <span className="text-muted-foreground">Model</span>
                      <span className="font-mono font-medium text-foreground">{input.model}</span>
                    </div>
                    <div className="flex items-center justify-between bg-secondary/50 rounded-md px-3 py-2">
                      <span className="text-muted-foreground">Output</span>
                      <span className="font-mono font-medium text-foreground">{input.output}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Arrow Down */}
          <div className="flex justify-center my-8">
            <div className="flex items-center gap-4">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex flex-col items-center">
                  <ArrowDown className="w-6 h-6 text-muted-foreground animate-bounce" style={{ animationDelay: `${i * 0.1}s` }} />
                </div>
              ))}
            </div>
          </div>

          {/* Fusion Model */}
          <div className="max-w-2xl mx-auto mb-8">
            <Card className="border-2 border-accent/50 bg-accent/5 shadow-lg">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent to-research-teal flex items-center justify-center shrink-0">
                    <Brain className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-center md:text-left">
                    <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                      Fusion Model
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Concatenates all modality embeddings (448-dim) → Fully Connected Layers → Sigmoid Activation
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                      <span className="text-xs font-mono bg-background px-3 py-1 rounded-full border border-border">
                        FC(448 → 256)
                      </span>
                      <span className="text-xs font-mono bg-background px-3 py-1 rounded-full border border-border">
                        ReLU + Dropout
                      </span>
                      <span className="text-xs font-mono bg-background px-3 py-1 rounded-full border border-border">
                        FC(256 → 64)
                      </span>
                      <span className="text-xs font-mono bg-background px-3 py-1 rounded-full border border-border">
                        FC(64 → 1)
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Arrow Down */}
          <div className="flex justify-center my-8">
            <ArrowDown className="w-8 h-8 text-accent animate-bounce" />
          </div>

          {/* Output */}
          <div className="max-w-xl mx-auto">
            <Card className="border-2 border-primary bg-primary/5 shadow-lg">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-research-navy flex items-center justify-center shrink-0">
                    <Map className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-center md:text-left">
                    <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                      Risk Score Output
                    </h3>
                    <p className="text-muted-foreground">
                      Binary classification (0-1) indicating infrastructure risk level for each urban zone. 
                      Aggregated scores generate city-wide risk heatmaps.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Technical Note */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg text-sm text-muted-foreground">
            <span className="font-medium">Training:</span>
            <span>BCEWithLogitsLoss • Adam Optimizer • Batch Size 32</span>
          </div>
        </div>
      </div>
    </section>
  );
};
