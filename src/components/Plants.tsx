import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Sprout, Calendar, Droplets, Sun } from "lucide-react";
import { translations, Language } from "../translations";

interface PlantsProps {
  language: Language;
}

export function Plants({ language }: PlantsProps) {
  const t = translations[language];
  const crops = [
    {
      id: 1,
      name: "Grano",
      field: "Campo Nord",
      planted: "15 Mar 2025",
      harvest: "20 Lug 2025",
      progress: 65,
      health: "Ottima",
      area: "45 ha",
      status: "growing"
    },
    {
      id: 2,
      name: "Mais",
      field: "Campo Sud",
      planted: "01 Apr 2025",
      harvest: "15 Ago 2025",
      progress: 52,
      health: "Buona",
      area: "38 ha",
      status: "growing"
    },
    {
      id: 3,
      name: "Soia",
      field: "Campo Est",
      planted: "20 Apr 2025",
      harvest: "25 Ago 2025",
      progress: 48,
      health: "Discreta",
      area: "32 ha",
      status: "growing"
    },
    {
      id: 4,
      name: "Girasoli",
      field: "Campo Ovest",
      planted: "10 Mag 2025",
      harvest: "05 Set 2025",
      progress: 35,
      health: "Ottima",
      area: "28 ha",
      status: "growing"
    },
  ];

  const conditions = [
    { icon: Droplets, label: t.irrigation, value: t.regular, color: "text-blue-600" },
    { icon: Sun, label: t.sunExposure, value: t.excellent, color: "text-yellow-600" },
    { icon: Sprout, label: t.growth, value: t.normalGrowth, color: "text-green-600" },
  ];

  const getHealthColor = (health: string) => {
    switch (health) {
      case "Ottima": return "bg-green-100 text-green-700";
      case "Buona": return "bg-blue-100 text-blue-700";
      case "Discreta": return "bg-yellow-100 text-yellow-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Condizioni Generali */}
      <Card className="p-4">
        <h2 className="mb-4">Condizioni Generali</h2>
        <div className="grid grid-cols-3 gap-3">
          {conditions.map((condition, index) => (
            <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
              <condition.icon className={`w-5 h-5 mx-auto mb-1 ${condition.color}`} />
              <p className="text-xs text-gray-600">{condition.label}</p>
              <p className="text-sm font-medium mt-1">{condition.value}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Piantagioni */}
      <div className="space-y-3">
        {crops.map((crop) => (
          <Card key={crop.id} className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Sprout className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium">{crop.name}</h3>
                  <p className="text-sm text-gray-600">{crop.field} • {crop.area}</p>
                </div>
              </div>
              <Badge className={getHealthColor(crop.health)}>{crop.health}</Badge>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Crescita</span>
                  <span className="font-medium">{crop.progress}%</span>
                </div>
                <Progress value={crop.progress} className="h-2" />
              </div>

              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">Piantato:</span>
                  <span className="font-medium">{crop.planted}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">Raccolto:</span>
                  <span className="font-medium">{crop.harvest}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
