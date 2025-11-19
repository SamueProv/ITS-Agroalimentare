import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { ArrowLeft, Plane, Battery, MapPin, Clock, Gauge, Ruler, Camera, Wifi, AlertCircle, PlayCircle, Pause, Home as HomeIcon } from "lucide-react";

interface DroneDetailProps {
  droneId: number;
  onBack: () => void;
}

export function DroneDetail({ droneId, onBack }: DroneDetailProps) {
  // Dati dei droni
  const dronesData: Record<number, any> = {
    1: {
      id: 1,
      name: "Drone A1",
      model: "AgriScan Pro X",
      serialNumber: "ASP-2024-001",
      status: "active",
      battery: 85,
      batteryHealth: 98,
      field: "Campo Nord",
      altitude: "45m",
      speed: "12 km/h",
      flightTime: "1h 23m",
      totalFlightTime: "156h",
      lastUpdate: "2 min fa",
      task: "Scansione multispettrale",
      taskProgress: 75,
      sensors: {
        camera: "Attiva - 4K",
        multispectral: "Attiva - RGB + NIR",
        thermal: "Attiva",
        gps: "Segnale forte"
      },
      stats: {
        totalMissions: 89,
        completedToday: 2,
        areaScanned: "124 ha",
        imagesCapture: "2,453"
      },
      maintenance: {
        lastCheck: "01 Nov 2025",
        nextCheck: "15 Nov 2025",
        status: "Ottimo"
      },
      currentMission: {
        name: "Scansione Multispettrale Campo Nord",
        startTime: "14:30",
        estimatedEnd: "16:00",
        progress: 75,
        waypoints: 24,
        completedWaypoints: 18
      }
    },
    2: {
      id: 2,
      name: "Drone B2",
      model: "AgriScan Pro",
      serialNumber: "ASP-2024-002",
      status: "active",
      battery: 62,
      batteryHealth: 95,
      field: "Campo Nord",
      altitude: "38m",
      speed: "10 km/h",
      flightTime: "2h 15m",
      totalFlightTime: "142h",
      lastUpdate: "1 min fa",
      task: "Rilevamento umidità",
      taskProgress: 45,
      sensors: {
        camera: "Attiva - 4K",
        multispectral: "Attiva - RGB + NIR",
        thermal: "Inattiva",
        gps: "Segnale forte"
      },
      stats: {
        totalMissions: 76,
        completedToday: 1,
        areaScanned: "98 ha",
        imagesCapture: "1,892"
      },
      maintenance: {
        lastCheck: "03 Nov 2025",
        nextCheck: "17 Nov 2025",
        status: "Ottimo"
      },
      currentMission: {
        name: "Rilevamento Umidità Suolo",
        startTime: "13:00",
        estimatedEnd: "16:30",
        progress: 45,
        waypoints: 32,
        completedWaypoints: 14
      }
    },
    3: {
      id: 3,
      name: "Drone C3",
      model: "AgriScan Lite",
      serialNumber: "ASL-2024-003",
      status: "charging",
      battery: 25,
      batteryHealth: 92,
      field: "Base di Ricarica",
      altitude: "0m",
      speed: "0 km/h",
      flightTime: "0h 00m",
      totalFlightTime: "98h",
      lastUpdate: "5 min fa",
      task: "In ricarica",
      taskProgress: 0,
      sensors: {
        camera: "Standby",
        multispectral: "Non disponibile",
        thermal: "Standby",
        gps: "Segnale forte"
      },
      stats: {
        totalMissions: 54,
        completedToday: 3,
        areaScanned: "67 ha",
        imagesCapture: "1,234"
      },
      maintenance: {
        lastCheck: "05 Nov 2025",
        nextCheck: "19 Nov 2025",
        status: "Buono"
      },
      currentMission: null
    },
    4: {
      id: 4,
      name: "Drone D4",
      model: "AgriScan Pro X",
      serialNumber: "ASP-2024-004",
      status: "active",
      battery: 90,
      batteryHealth: 99,
      field: "Campo Sud",
      altitude: "50m",
      speed: "15 km/h",
      flightTime: "0h 45m",
      totalFlightTime: "203h",
      lastUpdate: "Ora",
      task: "Monitoraggio irrigazione",
      taskProgress: 30,
      sensors: {
        camera: "Attiva - 4K",
        multispectral: "Attiva - RGB + NIR",
        thermal: "Attiva",
        gps: "Segnale forte"
      },
      stats: {
        totalMissions: 112,
        completedToday: 1,
        areaScanned: "178 ha",
        imagesCapture: "3,567"
      },
      maintenance: {
        lastCheck: "30 Ott 2025",
        nextCheck: "14 Nov 2025",
        status: "Ottimo"
      },
      currentMission: {
        name: "Monitoraggio Irrigazione Campo Sud",
        startTime: "15:15",
        estimatedEnd: "17:00",
        progress: 30,
        waypoints: 28,
        completedWaypoints: 8
      }
    },
    5: {
      id: 5,
      name: "Drone E5",
      model: "AgriScan Lite",
      serialNumber: "ASL-2024-005",
      status: "offline",
      battery: 100,
      batteryHealth: 100,
      field: "Hangar",
      altitude: "0m",
      speed: "0 km/h",
      flightTime: "0h 00m",
      totalFlightTime: "45h",
      lastUpdate: "2 ore fa",
      task: "In attesa",
      taskProgress: 0,
      sensors: {
        camera: "Standby",
        multispectral: "Non disponibile",
        thermal: "Standby",
        gps: "Segnale forte"
      },
      stats: {
        totalMissions: 28,
        completedToday: 0,
        areaScanned: "34 ha",
        imagesCapture: "678"
      },
      maintenance: {
        lastCheck: "06 Nov 2025",
        nextCheck: "20 Nov 2025",
        status: "Ottimo"
      },
      currentMission: null
    },
  };

  const drone = dronesData[droneId];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-700 border-green-200";
      case "charging": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "offline": return "bg-gray-100 text-gray-700 border-gray-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active": return "In Volo";
      case "charging": return "In Carica";
      case "offline": return "Offline";
      default: return "Sconosciuto";
    }
  };

  const getBatteryColor = (battery: number) => {
    if (battery > 60) return "text-green-600";
    if (battery > 30) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h2>{drone.name}</h2>
          <p className="text-sm text-gray-600">{drone.model}</p>
        </div>
        <Badge className={getStatusColor(drone.status)}>
          {getStatusText(drone.status)}
        </Badge>
      </div>

      {/* Status Overview */}
      <Card className="p-4">
        <div className="flex items-center justify-center mb-4">
          <div className="relative">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center ${
              drone.status === 'active' ? 'bg-green-100' : 
              drone.status === 'charging' ? 'bg-yellow-100' : 'bg-gray-100'
            }`}>
              <Plane className={`w-12 h-12 ${
                drone.status === 'active' ? 'text-green-600' : 
                drone.status === 'charging' ? 'text-yellow-600' : 'text-gray-600'
              }`} />
            </div>
            {drone.status === 'active' && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-pulse" />
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <Battery className={`w-5 h-5 mx-auto mb-1 ${getBatteryColor(drone.battery)}`} />
            <p className="text-xs text-gray-600">Batteria</p>
            <p className={`text-lg font-medium ${getBatteryColor(drone.battery)}`}>{drone.battery}%</p>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <MapPin className="w-5 h-5 mx-auto mb-1 text-blue-600" />
            <p className="text-xs text-gray-600">Posizione</p>
            <p className="text-lg font-medium truncate">{drone.field}</p>
          </div>
        </div>
      </Card>

      {/* Current Mission */}
      {drone.currentMission && (
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Plane className="w-5 h-5 text-blue-600" />
            <h3>Missione Corrente</h3>
          </div>
          <div className="space-y-3">
            <div>
              <p className="font-medium mb-1">{drone.currentMission.name}</p>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{drone.currentMission.startTime} - {drone.currentMission.estimatedEnd}</span>
                </div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Progresso</span>
                <span className="font-medium">{drone.currentMission.progress}%</span>
              </div>
              <Progress value={drone.currentMission.progress} className="h-2" />
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Waypoint</span>
              <span className="font-medium">{drone.currentMission.completedWaypoints}/{drone.currentMission.waypoints}</span>
            </div>

            <div className="flex gap-2 pt-2">
              <Button size="sm" variant="outline" className="flex-1">
                <Pause className="w-4 h-4 mr-2" />
                Pausa
              </Button>
              <Button size="sm" variant="outline" className="flex-1">
                <HomeIcon className="w-4 h-4 mr-2" />
                Richiama
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Flight Stats */}
      <Card className="p-4">
        <h3 className="mb-3">Dati di Volo</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
            <Ruler className="w-4 h-4 text-gray-600" />
            <div>
              <p className="text-xs text-gray-600">Altitudine</p>
              <p className="font-medium">{drone.altitude}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
            <Gauge className="w-4 h-4 text-gray-600" />
            <div>
              <p className="text-xs text-gray-600">Velocità</p>
              <p className="font-medium">{drone.speed}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
            <Clock className="w-4 h-4 text-gray-600" />
            <div>
              <p className="text-xs text-gray-600">Tempo Volo</p>
              <p className="font-medium">{drone.flightTime}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
            <Clock className="w-4 h-4 text-gray-600" />
            <div>
              <p className="text-xs text-gray-600">Totale</p>
              <p className="font-medium">{drone.totalFlightTime}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Sensors */}
      <Card className="p-4">
        <h3 className="mb-3">Sensori</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-gray-600" />
              <span className="text-sm">Camera 4K</span>
            </div>
            <Badge variant="secondary">{drone.sensors.camera}</Badge>
          </div>
          <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-gray-600" />
              <span className="text-sm">Multispettrale</span>
            </div>
            <Badge variant="secondary">{drone.sensors.multispectral}</Badge>
          </div>
          <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-gray-600" />
              <span className="text-sm">Termico</span>
            </div>
            <Badge variant="secondary">{drone.sensors.thermal}</Badge>
          </div>
          <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
            <div className="flex items-center gap-2">
              <Wifi className="w-4 h-4 text-gray-600" />
              <span className="text-sm">GPS</span>
            </div>
            <Badge variant="secondary">{drone.sensors.gps}</Badge>
          </div>
        </div>
      </Card>

      {/* Statistics */}
      <Card className="p-4">
        <h3 className="mb-3">Statistiche</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <p className="text-2xl font-medium text-blue-600">{drone.stats.totalMissions}</p>
            <p className="text-xs text-gray-600">Missioni Totali</p>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <p className="text-2xl font-medium text-green-600">{drone.stats.completedToday}</p>
            <p className="text-xs text-gray-600">Oggi</p>
          </div>
          <div className="text-center p-3 bg-purple-50 rounded-lg">
            <p className="text-2xl font-medium text-purple-600">{drone.stats.areaScanned}</p>
            <p className="text-xs text-gray-600">Area Scansionata</p>
          </div>
          <div className="text-center p-3 bg-orange-50 rounded-lg">
            <p className="text-2xl font-medium text-orange-600">{drone.stats.imagesCapture}</p>
            <p className="text-xs text-gray-600">Immagini Catturate</p>
          </div>
        </div>
      </Card>

      {/* Maintenance */}
      <Card className="p-4">
        <h3 className="mb-3">Manutenzione</h3>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Ultimo Controllo</span>
            <span className="font-medium">{drone.maintenance.lastCheck}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Prossimo Controllo</span>
            <span className="font-medium">{drone.maintenance.nextCheck}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Stato</span>
            <Badge className="bg-green-100 text-green-700">{drone.maintenance.status}</Badge>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Salute Batteria</span>
            <span className="font-medium">{drone.batteryHealth}%</span>
          </div>
        </div>
      </Card>

      {/* Info */}
      <Card className="p-3 bg-blue-50 border-blue-200">
        <p className="text-xs text-blue-900">
          <span className="font-medium">S/N:</span> {drone.serialNumber} • 
          <span className="font-medium"> Aggiornato:</span> {drone.lastUpdate}
        </p>
      </Card>
    </div>
  );
}
