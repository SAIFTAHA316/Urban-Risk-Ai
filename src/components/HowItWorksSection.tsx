import { 
  Layers, 
  BrainCircuit, 
  MessageSquareText, 
  Timer,
  Combine,
  Sparkles
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const aiModels = [
  {
    icon: Layers,
    title: "Convolutional Neural Networks (CNN)",
    subtitle: "For Image Analysis",
    color: "from-viz-satellite to-viz-street",
    description: "CNNs are deep learning models designed to process visual data. They use layered filters to detect patterns—from simple edges to complex structures—making them ideal for analyzing satellite and street imagery.",
    howItWorks: [
      "Input: RGB image (128×128 pixels)",
      "Convolutional layers extract visual features",
      "Pooling layers reduce dimensionality",
      "Fully connected layer outputs feature embedding",
    ],
    usedFor: "Detecting structural damage, illegal construction, infrastructure patterns",
  },
  {
    icon: MessageSquareText,
    title: "Long Short-Term Memory (LSTM)",
    subtitle: "For Text Processing",
    color: "from-viz-text to-research-teal",
    description: "LSTMs are recurrent neural networks that excel at understanding sequential data. They can capture context and meaning in text by remembering relevant information across long sequences.",
    howItWorks: [
      "Input: Tokenized complaint text (50 tokens)",
      "Embedding layer converts words to vectors",
      "LSTM cells process sequence with memory",
      "Final hidden state captures meaning",
    ],
    usedFor: "Understanding civic complaints, extracting risk-related keywords and sentiment",
  },
  {
    icon: Timer,
    title: "Time Series Models (LSTM/MLP)",
    subtitle: "For Sensor Data",
    color: "from-viz-weather to-research-amber",
    description: "These models analyze temporal patterns in sensor readings. They can detect trends, anomalies, and seasonal patterns that indicate potential infrastructure stress.",
    howItWorks: [
      "Input: 24-hour sensor readings (temp, humidity, etc.)",
      "Normalize data to standard scale",
      "Process through LSTM or dense layers",
      "Output temporal feature embedding",
    ],
    usedFor: "Detecting weather-related risks, monitoring environmental conditions",
  },
  {
    icon: Combine,
    title: "Multimodal Fusion Network",
    subtitle: "For Integration",
    color: "from-accent to-primary",
    description: "The fusion network combines representations from all modalities into a unified understanding. It learns how different data sources complement each other for better predictions.",
    howItWorks: [
      "Concatenate all modality embeddings (448 dims)",
      "Dense layers learn cross-modal patterns",
      "Dropout prevents overfitting",
      "Sigmoid outputs probability score",
    ],
    usedFor: "Combining insights from all sources into a single risk score",
  },
];

export const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-sm font-medium text-accent bg-accent/10 rounded-full mb-4">
            Technical Deep Dive
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            How the AI Models Work
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Understanding the neural network architectures that power our multimodal risk detection system—
            explained in accessible terms for researchers and practitioners alike.
          </p>
        </div>

        {/* Model Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {aiModels.map((model, index) => (
            <Card key={index} className="border-border/50 overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${model.color} flex items-center justify-center shrink-0`}>
                    <model.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <CardTitle className="font-display text-xl mb-1">{model.title}</CardTitle>
                    <CardDescription className="text-accent font-medium">{model.subtitle}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground">{model.description}</p>
                
                {/* How It Works Steps */}
                <div>
                  <h4 className="font-display font-semibold text-sm text-foreground mb-3 flex items-center gap-2">
                    <BrainCircuit className="w-4 h-4 text-accent" />
                    Processing Pipeline
                  </h4>
                  <div className="space-y-2">
                    {model.howItWorks.map((step, stepIndex) => (
                      <div key={stepIndex} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center shrink-0 text-xs font-mono font-bold text-muted-foreground">
                          {stepIndex + 1}
                        </div>
                        <span className="text-sm text-foreground/80">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Used For */}
                <div className="pt-4 border-t border-border/50">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Used For: </span>
                      <span className="text-sm text-foreground/80">{model.usedFor}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Training Note */}
        <div className="mt-12 text-center">
          <Card className="inline-block border-border/50 bg-card">
            <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <BrainCircuit className="w-6 h-6 text-accent" />
              </div>
              <div className="text-center sm:text-left">
                <h4 className="font-display font-semibold text-foreground">Training Configuration</h4>
                <p className="text-sm text-muted-foreground">
                  BCEWithLogitsLoss • Adam Optimizer (lr=0.001) • Batch Size 32 • 5 Epochs • ~99% simulated accuracy
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
