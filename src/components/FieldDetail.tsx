import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { ArrowLeft, MapPin, Droplets, Sprout, Calendar, Plane, Battery, AlertCircle, TrendingUp, Sun, Wind } from "lucide-react";

interface FieldDetailProps {
  fieldId: number;
  onBack: () => void;
  onDroneClick: (droneId: number) => void;
}

export function FieldDetail({ fieldId, onBack, onDroneClick }: FieldDetailProps) {
  // Dati del campo basati sull'ID
  const fieldsData: Record<number, any> = {
    1: {
      id: 1,
      name: "Campo Nord",
      area: "45 ha",
      crop: "Grano",
      planted: "15 Mar 2025",
      harvestDate: "20 Lug 2025",
      progress: 65,
      health: "Ottima",
      moisture: 65,
      moistureStatus: "optimal",
      temperature: "22°C",
      weather: "Soleggiato",
      windSpeed: "12 km/h",
      drones: [
        { id: 1, name: "Drone A1", status: "active", battery: 85, task: "Scansione multispettrale", progress: 75 },
        { id: 2, name: "Drone B2", status: "active", battery: 62, task: "Rilevamento umidità", progress: 45 },
        { id: 5, name: "Drone E5", status: "offline", battery: 100, task: "In attesa", progress: 0 },
      ],
      zones: [
        { name: "Zona A", moisture: 68, health: "Ottima" },
        { name: "Zona B", moisture: 63, health: "Ottima" },
        { name: "Zona C", moisture: 64, health: "Buona" },
      ],
      alerts: []
    },
    2: {
      id: 2,
      name: "Campo Sud",
      area: "38 ha",
      crop: "Mais",
      planted: "01 Apr 2025",
      harvestDate: "15 Ago 2025",
      progress: 52,
      health: "Buona",
      moisture: 42,
      moistureStatus: "low",
      temperature: "24°C",
      weather: "Parzialmente nuvoloso",
      windSpeed: "8 km/h",
      drones: [
        { id: 3, name: "Drone C3", status: "charging", battery: 25, task: "In ricarica", progress: 0 },
        { id: 4, name: "Drone D4", status: "active", battery: 90, task: "Monitoraggio irrigazione", progress: 30 },
      ],
      zones: [
        { name: "Zona A", moisture: 38, health: "Discreta" },
        { name: "Zona B", moisture: 45, health: "Buona" },
        { name: "Zona C", moisture: 43, health: "Buona" },
      ],
      alerts: [
        { type: "warning", message: "Umidità sotto il livello ottimale. Irrigazione raccomandata entro 24 ore." }
      ]
    },
    3: {
      id: 3,
      name: "Campo Est",
      area: "32 ha",
      crop: "Soia",
      planted: "20 Apr 2025",
      harvestDate: "25 Ago 2025",
      progress: 48,
      health: "Buona",
      moisture: 78,
      moistureStatus: "high",
      temperature: "21°C",
      weather: "Nuvoloso",
      windSpeed: "15 km/h",
      drones: [
        { id: 1, name: "Drone A1", status: "active", battery: 85, task: "Analisi crescita", progress: 60 },
        { id: 2, name: "Drone B2", status: "offline", battery: 100, task: "In hangar", progress: 0 },
      ],
      zones: [
        { name: "Zona A", moisture: 80, health: "Buona" },
        { name: "Zona B", moisture: 76, health: "Buona" },
        { name: "Zona C", moisture: 78, health: "Ottima" },
      ],
      alerts: [
        { type: "info", message: "Umidità elevata. Verificare sistema di drenaggio." }
      ]
    },
    4: {
      id: 4,
      name: "Campo Ovest",
      area: "28 ha",
      crop: "Girasoli",
      planted: "10 Mag 2025",
      harvestDate: "05 Set 2025",
      progress: 35,
      health: "Ottima",
      moisture: 55,
      moistureStatus: "optimal",
      temperature: "23°C",
      weather: "Soleggiato",
      windSpeed: "10 km/h",
      drones: [
        { id: 5, name: "Drone E5", status: "offline", battery: 100, task: "Pronto per missione", progress: 0 },
      ],
      zones: [
        { name: "Zona A", moisture: 52, health: "Ottima" },
        { name: "Zona B", moisture: 58, health: "Ottima" },
        { name: "Zona C", moisture: 55, health: "Ottima" },
      ],
      alerts: []
    },
  };

  const field = fieldsData[fieldId];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-500";
      case "charging": return "bg-yellow-500";
      case "offline": return "bg-gray-400";
      default: return "bg-gray-400";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-700";
      case "charging": return "bg-yellow-100 text-yellow-700";
      case "offline": return "bg-gray-100 text-gray-700";
      default: return "bg-gray-100 text-gray-700";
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

  return (
    <div className="space-y-4 pb-20">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h2>{field.name}</h2>
          <p className="text-sm text-gray-600">{field.crop} • {field.area}</p>
        </div>
      </div>

      {/* Alerts */}
      {field.alerts.length > 0 && (
        <div className="space-y-2">
          {field.alerts.map((alert: any, index: number) => (
            <Card key={index} className={`p-4 ${alert.type === 'warning' ? 'bg-amber-50 border-amber-200' : 'bg-blue-50 border-blue-200'}`}>
              <div className="flex items-start gap-2">
                <AlertCircle className={`w-5 h-5 mt-0.5 ${alert.type === 'warning' ? 'text-amber-600' : 'text-blue-600'}`} />
                <p className={`text-sm ${alert.type === 'warning' ? 'text-amber-900' : 'text-blue-900'}`}>{alert.message}</p>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Field Stats */}
      <Card className="p-4">
        <h3 className="mb-3">Stato del Campo</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sprout className="w-4 h-4 text-green-600" />
              <p className="text-sm text-gray-600">Salute Piante</p>
            </div>
            <p className="text-lg font-medium text-green-600">{field.health}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Droplets className="w-4 h-4 text-blue-600" />
              <p className="text-sm text-gray-600">Umidità</p>
            </div>
            <p className={`text-lg font-medium ${getMoistureColor(field.moistureStatus)}`}>{field.moisture}%</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sun className="w-4 h-4 text-yellow-600" />
              <p className="text-sm text-gray-600">Temperatura</p>
            </div>
            <p className="text-lg font-medium">{field.temperature}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Wind className="w-4 h-4 text-gray-600" />
              <p className="text-sm text-gray-600">Vento</p>
            </div>
            <p className="text-lg font-medium">{field.windSpeed}</p>
          </div>
        </div>
      </Card>

      {/* Growth Progress */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-5 h-5 text-green-600" />
          <h3>Crescita</h3>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Progresso</span>
            <span className="font-medium">{field.progress}%</span>
          </div>
          <Progress value={field.progress} className="h-3" />
          <div className="flex items-center justify-between text-sm mt-3">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">Piantato: {field.planted}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">Raccolto: {field.harvestDate}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Zones */}
      <Card className="p-4">
        <h3 className="mb-3">Dettaglio Zone</h3>
        <div className="grid grid-cols-3 gap-2">
          {field.zones.map((zone: any) => (
            <div key={zone.name} className="p-3 bg-gray-50 rounded-lg text-center">
              <p className="text-sm font-medium mb-1">{zone.name}</p>
              <div className="flex items-center justify-center gap-1 mb-1">
                <Droplets className="w-3 h-3 text-blue-600" />
                <p className="text-xs text-gray-600">{zone.moisture}%</p>
              </div>
              <p className="text-xs text-gray-600">{zone.health}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Drones Assigned */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Plane className="w-5 h-5 text-blue-600" />
          <h3>Droni Assegnati</h3>
          <Badge variant="secondary">{field.drones.filter((d: any) => d.status === 'active').length}/{field.drones.length}</Badge>
        </div>
        <div className="space-y-3">
          {field.drones.map((drone: any) => (
            <div
              key={drone.id}
              className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
              onClick={() => onDroneClick(drone.id)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(drone.status)}`} />
                  <p className="font-medium">{drone.name}</p>
                </div>
                <Badge className={getStatusBadge(drone.status)}>
                  {drone.status === 'active' ? 'Attivo' : drone.status === 'charging' ? 'In Carica' : 'Offline'}
                </Badge>
              </div>
              <p className="text-sm text-gray-600 mb-2">{drone.task}</p>
              {drone.status === 'active' && drone.progress > 0 && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">Progresso missione</span>
                    <span className="font-medium">{drone.progress}%</span>
                  </div>
                  <Progress value={drone.progress} className="h-1.5" />
                </div>
              )}
              <div className="flex items-center gap-2 mt-2">
                <Battery className="w-4 h-4 text-gray-500" />
                <Progress value={drone.battery} className="flex-1 h-1.5" />
                <span className="text-xs text-gray-600">{drone.battery}%</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
