import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, AlertTriangle, TrendingUp, RefreshCw } from "lucide-react";

// Simulated zone data
const generateZones = () => {
  const zones = [];
  const zoneNames = [
    "Dharavi Central", "Sanjay Colony", "Govindpuri", "Tigri Extension",
    "Sangam Vihar", "Madanpur Khadar", "Okhla Phase II", "Jamia Nagar",
    "Batla House", "Shaheen Bagh", "Mayur Vihar", "Patparganj",
    "Seemapuri", "Dilshad Garden", "Nand Nagri", "Mandoli"
  ];
  
  for (let i = 0; i < 16; i++) {
    const risk = Math.random();
    zones.push({
      id: i + 1,
      name: zoneNames[i],
      riskScore: risk,
      riskLevel: risk > 0.7 ? "critical" : risk > 0.5 ? "high" : risk > 0.3 ? "medium" : "low",
      population: Math.floor(Math.random() * 50000) + 10000,
      incidents: Math.floor(risk * 20) + 1,
    });
  }
  return zones;
};

const getRiskColor = (score: number) => {
  if (score > 0.7) return "bg-risk-critical";
  if (score > 0.5) return "bg-risk-high";
  if (score > 0.3) return "bg-risk-medium";
  return "bg-risk-low";
};

const getRiskBorder = (score: number) => {
  if (score > 0.7) return "border-risk-critical";
  if (score > 0.5) return "border-risk-high";
  if (score > 0.3) return "border-risk-medium";
  return "border-risk-low";
};

export const RiskHeatmap = () => {
  const [zones, setZones] = useState(generateZones());
  const [selectedZone, setSelectedZone] = useState<typeof zones[0] | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setZones(generateZones());
      setSelectedZone(null);
      setIsRefreshing(false);
    }, 500);
  };

  const avgRisk = zones.reduce((sum, z) => sum + z.riskScore, 0) / zones.length;
  const criticalZones = zones.filter(z => z.riskScore > 0.7).length;
  const totalPopulation = zones.reduce((sum, z) => sum + z.population, 0);

  return (
    <section id="heatmap" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 text-sm font-medium text-accent bg-accent/10 rounded-full mb-4">
            Interactive Demo
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Simulated Risk Heatmap
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore our AI-generated risk predictions across urban zones. 
            Click any zone to see detailed metrics. Data is randomly simulated for demonstration.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold font-display text-foreground">
                {(avgRisk * 100).toFixed(1)}%
              </div>
              <div className="text-sm text-muted-foreground">Avg Risk Score</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold font-display text-risk-critical">
                {criticalZones}
              </div>
              <div className="text-sm text-muted-foreground">Critical Zones</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold font-display text-foreground">
                {zones.length}
              </div>
              <div className="text-sm text-muted-foreground">Monitored Zones</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold font-display text-foreground">
                {(totalPopulation / 1000).toFixed(0)}K
              </div>
              <div className="text-sm text-muted-foreground">Population</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Heatmap Grid */}
          <div className="lg:col-span-2">
            <Card className="border-border/50">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="font-display">City Zone Risk Map</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={refreshData}
                  disabled={isRefreshing}
                  className="gap-2"
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-2">
                  {zones.map((zone) => (
                    <button
                      key={zone.id}
                      onClick={() => setSelectedZone(zone)}
                      className={`
                        relative aspect-square rounded-lg transition-all duration-200
                        ${getRiskColor(zone.riskScore)} 
                        ${selectedZone?.id === zone.id ? 'ring-2 ring-foreground ring-offset-2' : ''}
                        hover:scale-105 hover:shadow-lg
                        flex items-center justify-center
                      `}
                    >
                      <div className="text-white text-center p-2">
                        <div className="text-xs font-medium truncate max-w-full px-1">
                          {zone.name.split(' ')[0]}
                        </div>
                        <div className="text-lg font-bold">
                          {(zone.riskScore * 100).toFixed(0)}%
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Legend */}
                <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-border/50">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-risk-low" />
                    <span className="text-sm text-muted-foreground">Low (0-30%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-risk-medium" />
                    <span className="text-sm text-muted-foreground">Medium (30-50%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-risk-high" />
                    <span className="text-sm text-muted-foreground">High (50-70%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-risk-critical" />
                    <span className="text-sm text-muted-foreground">Critical (70%+)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Zone Details Panel */}
          <div>
            <Card className={`border-2 transition-colors ${selectedZone ? getRiskBorder(selectedZone.riskScore) : 'border-border/50'}`}>
              <CardHeader>
                <CardTitle className="font-display flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Zone Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedZone ? (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground mb-1">
                        {selectedZone.name}
                      </h3>
                      <span className={`
                        text-xs font-medium px-2 py-1 rounded-full capitalize
                        ${selectedZone.riskLevel === 'critical' ? 'bg-risk-critical/10 text-risk-critical' : ''}
                        ${selectedZone.riskLevel === 'high' ? 'bg-risk-high/10 text-risk-high' : ''}
                        ${selectedZone.riskLevel === 'medium' ? 'bg-risk-medium/10 text-risk-medium' : ''}
                        ${selectedZone.riskLevel === 'low' ? 'bg-risk-low/10 text-risk-low' : ''}
                      `}>
                        {selectedZone.riskLevel} risk
                      </span>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <AlertTriangle className="w-4 h-4" />
                          <span className="text-sm">Risk Score</span>
                        </div>
                        <span className="font-mono font-bold text-lg">
                          {(selectedZone.riskScore * 100).toFixed(1)}%
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">Population</span>
                        </div>
                        <span className="font-mono font-bold text-lg">
                          {selectedZone.population.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <TrendingUp className="w-4 h-4" />
                          <span className="text-sm">Recent Incidents</span>
                        </div>
                        <span className="font-mono font-bold text-lg">
                          {selectedZone.incidents}
                        </span>
                      </div>
                    </div>

                    {/* Risk Breakdown */}
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-3">Risk Factors (Simulated)</h4>
                      <div className="space-y-2">
                        {['Electrical', 'Water', 'Structural', 'Fire'].map((factor) => {
                          const value = Math.random() * selectedZone.riskScore;
                          return (
                            <div key={factor} className="space-y-1">
                              <div className="flex justify-between text-xs">
                                <span className="text-muted-foreground">{factor}</span>
                                <span className="font-mono">{(value * 100).toFixed(0)}%</span>
                              </div>
                              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                <div 
                                  className={`h-full ${getRiskColor(value)} transition-all duration-500`}
                                  style={{ width: `${value * 100}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <MapPin className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>Click a zone on the map to see detailed risk metrics</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
