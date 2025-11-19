import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { Droplets, MapPin, TrendingUp, TrendingDown, AlertTriangle, CheckCircle2 } from "lucide-react";
import { translations, Language } from "../translations";

interface SoilMoistureProps {
  language: Language;
}

export function SoilMoisture({ language }: SoilMoistureProps) {
  const t = translations[language];
  const fields = [
    {
      id: 1,
      name: "Campo Nord",
      area: "45 ha",
      moisture: 65,
      status: "optimal",
      trend: "stable",
      lastUpdate: "15 min fa",
      zones: [
        { name: "Zona A", moisture: 68 },
        { name: "Zona B", moisture: 63 },
        { name: "Zona C", moisture: 64 },
      ],
      recommendation: "Nessuna azione richiesta",
      nextIrrigation: "3 giorni"
    },
    {
      id: 2,
      name: "Campo Sud",
      area: "38 ha",
      moisture: 42,
      status: "low",
      trend: "decreasing",
      lastUpdate: "10 min fa",
      zones: [
        { name: "Zona A", moisture: 38 },
        { name: "Zona B", moisture: 45 },
        { name: "Zona C", moisture: 43 },
      ],
      recommendation: "Irrigazione raccomandata entro 24 ore",
      nextIrrigation: "Oggi"
    },
    {
      id: 3,
      name: "Campo Est",
      area: "32 ha",
      moisture: 78,
      status: "high",
      trend: "stable",
      lastUpdate: "20 min fa",
      zones: [
        { name: "Zona A", moisture: 80 },
        { name: "Zona B", moisture: 76 },
        { name: "Zona C", moisture: 78 },
      ],
      recommendation: "Verificare drenaggio",
      nextIrrigation: "5 giorni"
    },
    {
      id: 4,
      name: "Campo Ovest",
      area: "28 ha",
      moisture: 55,
      status: "optimal",
      trend: "increasing",
      lastUpdate: "25 min fa",
      zones: [
        { name: "Zona A", moisture: 52 },
        { name: "Zona B", moisture: 58 },
        { name: "Zona C", moisture: 55 },
      ],
      recommendation: "Livelli ottimali",
      nextIrrigation: "4 giorni"
    },
  ];

  const moistureRanges = [
    { label: t.low, range: "< 45%", color: "bg-red-500", count: fields.filter(f => f.moisture < 45).length },
    { label: t.optimal, range: "45-75%", color: "bg-green-500", count: fields.filter(f => f.moisture >= 45 && f.moisture <= 75).length },
    { label: t.high, range: "> 75%", color: "bg-blue-500", count: fields.filter(f => f.moisture > 75).length },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "optimal": return "bg-green-100 text-green-700";
      case "low": return "bg-red-100 text-red-700";
      case "high": return "bg-blue-100 text-blue-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "optimal": return t.optimal;
      case "low": return t.low;
      case "high": return t.high;
      default: return t.unknown;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "optimal": return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case "low": return <AlertTriangle className="w-5 h-5 text-red-600" />;
      case "high": return <Droplets className="w-5 h-5 text-blue-600" />;
      default: return null;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "increasing": return <TrendingUp className="w-4 h-4 text-green-600" />;
      case "decreasing": return <TrendingDown className="w-4 h-4 text-red-600" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Header Stats */}
      <div className="grid grid-cols-3 gap-3">
        {moistureRanges.map((range) => (
          <Card key={range.label} className="p-3">
            <div className="flex items-center justify-center mb-2">
              <div className={`w-3 h-3 rounded-full ${range.color}`} />
            </div>
            <p className="text-2xl font-medium text-center">{range.count}</p>
            <p className="text-xs text-gray-600 text-center">{range.label}</p>
            <p className="text-xs text-gray-500 text-center">{range.range}</p>
          </Card>
        ))}
      </div>

      {/* Campi */}
      <div className="space-y-3">
        {fields.map((field) => (
          <Card key={field.id} className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  {getStatusIcon(field.status)}
                </div>
                <div>
                  <h3 className="font-medium">{field.name}</h3>
                  <p className="text-sm text-gray-600">{field.area}</p>
                </div>
              </div>
              <Badge className={getStatusColor(field.status)}>
                {getStatusText(field.status)}
              </Badge>
            </div>

            {/* Umidità Media */}
            <div className="mb-3">
              <div className="flex items-center justify-between text-sm mb-2">
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-blue-600" />
                  <span className="text-gray-600">{t.averageMoisture}</span>
                  {getTrendIcon(field.trend)}
                </div>
                <span className="text-xl font-medium">{field.moisture}%</span>
              </div>
              <Progress value={field.moisture} className="h-3" />
            </div>

            {/* Zone */}
            <div className="mb-3">
              <p className="text-sm text-gray-600 mb-2">{t.zoneDetail}</p>
              <div className="grid grid-cols-3 gap-2">
                {field.zones.map((zone) => (
                  <div key={zone.name} className="p-2 bg-gray-50 rounded text-center">
                    <p className="text-xs text-gray-600">{zone.name}</p>
                    <p className="text-sm font-medium">{zone.moisture}%</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Raccomandazioni */}
            <div className={`p-3 rounded-lg mb-3 ${
              field.status === 'low' ? 'bg-red-50 border border-red-200' :
              field.status === 'high' ? 'bg-blue-50 border border-blue-200' :
              'bg-green-50 border border-green-200'
            }`}>
              <p className="text-sm font-medium mb-1">{t.recommendation}</p>
              <p className="text-sm text-gray-700">{field.recommendation}</p>
            </div>

            {/* Info Aggiuntive */}
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{t.nextIrrigation}: {field.nextIrrigation}</span>
              </div>
            </div>

            {/* Azione */}
            {field.status === 'low' && (
              <Button className="w-full mt-3" variant="destructive">
                <Droplets className="w-4 h-4 mr-2" />
                {t.startIrrigation}
              </Button>
            )}

            <p className="text-xs text-gray-500 text-right mt-2">{t.updated} {field.lastUpdate}</p>
          </Card>
        ))}
      </div>

      {/* Info Card */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-3">
          <Droplets className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <p className="font-medium text-blue-900">{t.optimalLevels}</p>
            <p className="text-sm text-blue-700">{t.optimalMoistureInfo}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
