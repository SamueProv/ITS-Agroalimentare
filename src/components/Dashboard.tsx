import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { MapPin, Droplets, Sprout, Plane, TrendingUp, AlertCircle, ChevronRight } from "lucide-react";
import { translations, Language } from "../translations";

interface DashboardProps {
  onFieldClick: (fieldId: number) => void;
  language: Language;
}

export function Dashboard({ onFieldClick, language }: DashboardProps) {
  const t = translations[language];
  const fields = [
    {
      id: 1,
      name: "Campo Nord",
      area: "45 ha",
      crop: "Grano",
      progress: 65,
      health: "Ottima",
      moisture: 65,
      moistureStatus: "optimal",
      activeDrones: 2,
      totalDrones: 3,
      lastUpdate: "15 min fa",
      alerts: 0
    },
    {
      id: 2,
      name: "Campo Sud",
      area: "38 ha",
      crop: "Mais",
      progress: 52,
      health: "Buona",
      moisture: 42,
      moistureStatus: "low",
      activeDrones: 1,
      totalDrones: 2,
      lastUpdate: "10 min fa",
      alerts: 1
    },
    {
      id: 3,
      name: "Campo Est",
      area: "32 ha",
      crop: "Soia",
      progress: 48,
      health: "Buona",
      moisture: 78,
      moistureStatus: "high",
      activeDrones: 1,
      totalDrones: 2,
      lastUpdate: "20 min fa",
      alerts: 0
    },
    {
      id: 4,
      name: "Campo Ovest",
      area: "28 ha",
      crop: "Girasoli",
      progress: 35,
      health: "Ottima",
      moisture: 55,
      moistureStatus: "optimal",
      activeDrones: 0,
      totalDrones: 1,
      lastUpdate: "30 min fa",
      alerts: 0
    },
  ];

  const summary = {
    totalFields: fields.length,
    totalArea: fields.reduce((sum, f) => sum + parseInt(f.area), 0),
    activeDrones: fields.reduce((sum, f) => sum + f.activeDrones, 0),
    totalAlerts: fields.reduce((sum, f) => sum + f.alerts, 0),
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case "Ottima": return "text-green-600";
      case "Buona": return "text-blue-600";
      case "Discreta": return "text-yellow-600";
      default: return "text-gray-600";
    }
  };

  const getMoistureColor = (status: string) => {
    switch (status) {
      case "optimal": return "text-green-600";
      case "low": return "text-red-600";
      case "high": return "text-blue-600";
      default: return "text-gray-600";
    }
  };

  const getMoistureBadge = (status: string) => {
    switch (status) {
      case "optimal": return "bg-green-100 text-green-700";
      case "low": return "bg-red-100 text-red-700";
      case "high": return "bg-blue-100 text-blue-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 text-white">
        <h2 className="text-white mb-1">{t.overview}</h2>
        <p className="text-sm text-green-100">{t.clickField}</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-3">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-4 h-4 text-green-600" />
            <p className="text-sm text-gray-600">{t.totalFields}</p>
          </div>
          <p className="text-2xl font-medium">{summary.totalFields}</p>
          <p className="text-xs text-gray-500">{summary.totalArea} ha</p>
        </Card>
        
        <Card className="p-3">
          <div className="flex items-center gap-2 mb-1">
            <Plane className="w-4 h-4 text-blue-600" />
            <p className="text-sm text-gray-600">{t.activeDrones}</p>
          </div>
          <p className="text-2xl font-medium">{summary.activeDrones}</p>
          <p className="text-xs text-gray-500">{t.inOperation}</p>
        </Card>
      </div>

      {/* Alerts */}
      {summary.totalAlerts > 0 && (
        <Card className="p-4 bg-amber-50 border-amber-200">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-amber-900">{summary.totalAlerts} {t.activeAlert}</p>
              <p className="text-sm text-amber-700">Campo Sud - {t.lowHumidity}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Fields Grid */}
      <div className="space-y-3">
        <h3 className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-gray-600" />
          {t.yourFields}
        </h3>
        
        {fields.map((field) => (
          <Card
            key={field.id}
            className="p-4 cursor-pointer hover:shadow-md transition-shadow active:scale-98"
            onClick={() => onFieldClick(field.id)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium">{field.name}</h3>
                  {field.alerts > 0 && (
                    <div className="w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </div>
                <p className="text-sm text-gray-600">{field.crop} • {field.area}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 mb-3">
              <div>
                <div className="flex items-center gap-1 mb-1">
                  <Sprout className="w-3 h-3 text-gray-500" />
                  <p className="text-xs text-gray-600">{t.health}</p>
                </div>
                <p className={`text-sm font-medium ${getHealthColor(field.health)}`}>
                  {field.health}
                </p>
              </div>
              
              <div>
                <div className="flex items-center gap-1 mb-1">
                  <Droplets className="w-3 h-3 text-gray-500" />
                  <p className="text-xs text-gray-600">{t.humidity}</p>
                </div>
                <p className={`text-sm font-medium ${getMoistureColor(field.moistureStatus)}`}>
                  {field.moisture}%
                </p>
              </div>
              
              <div>
                <div className="flex items-center gap-1 mb-1">
                  <TrendingUp className="w-3 h-3 text-gray-500" />
                  <p className="text-xs text-gray-600">{t.growth}</p>
                </div>
                <p className="text-sm font-medium">
                  {field.progress}%
                </p>
              </div>
            </div>

            {/* Drones Status */}
            <div className="flex items-center justify-between pt-3 border-t">
              <div className="flex items-center gap-2">
                <Plane className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-gray-600">
                  {field.activeDrones}/{field.totalDrones} {t.activeDronesCount}
                </span>
              </div>
              <Badge variant="secondary" className="text-xs">
                {field.lastUpdate}
              </Badge>
            </div>

            {/* Moisture Alert */}
            {field.moistureStatus !== "optimal" && (
              <div className="mt-2 pt-2 border-t">
                <Badge className={getMoistureBadge(field.moistureStatus)}>
                  {field.moistureStatus === "low" ? t.irrigationNeeded : t.highMoisture}
                </Badge>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
