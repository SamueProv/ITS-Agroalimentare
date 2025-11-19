import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Share2, Download, Users, Send, TrendingUp, Package } from "lucide-react";

export function Sharing() {
  const harvestReports = [
    {
      id: 1,
      crop: "Grano",
      field: "Campo Nord",
      date: "20 Lug 2025",
      yield: "4.2 t/ha",
      quality: "A",
      status: "previsto"
    },
    {
      id: 2,
      crop: "Mais",
      field: "Campo Sud",
      date: "15 Ago 2025",
      yield: "9.8 t/ha",
      quality: "A+",
      status: "previsto"
    },
    {
      id: 3,
      crop: "Orzo",
      field: "Campo Ovest",
      date: "15 Giu 2025",
      yield: "3.8 t/ha",
      quality: "A",
      status: "completato"
    },
  ];

  const sharedWith = [
    { name: "Marco Rossi", role: "Agronomo", access: "Visualizza" },
    { name: "Laura Bianchi", role: "Consulente", access: "Modifica" },
    { name: "Giuseppe Verdi", role: "Investitore", access: "Visualizza" },
  ];

  const fieldStatus = [
    { field: "Campo Nord", status: "In crescita", progress: 65, condition: "Ottima" },
    { field: "Campo Sud", status: "In crescita", progress: 52, condition: "Buona" },
    { field: "Campo Est", status: "In crescita", progress: 48, condition: "Buona" },
    { field: "Campo Ovest", status: "In preparazione", progress: 15, condition: "N/A" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completato": return "bg-green-100 text-green-700";
      case "previsto": return "bg-blue-100 text-blue-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Stato Campi */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h2>Stato dei Campi</h2>
          </div>
          <Button size="sm" variant="outline">
            <Share2 className="w-4 h-4 mr-2" />
            Condividi
          </Button>
        </div>
        <div className="space-y-3">
          {fieldStatus.map((field) => (
            <div key={field.field} className="p-3 bg-gray-50 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium">{field.field}</p>
                  <p className="text-sm text-gray-600">{field.status}</p>
                </div>
                <Badge variant="secondary">{field.condition}</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Report Raccolto */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-600" />
            <h2>Report Raccolto</h2>
          </div>
          <Button size="sm" variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Esporta
          </Button>
        </div>
        <div className="space-y-3">
          {harvestReports.map((report) => (
            <div key={report.id} className="p-3 bg-gray-50 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium">{report.crop}</p>
                  <p className="text-sm text-gray-600">{report.field}</p>
                </div>
                <Badge className={getStatusColor(report.status)}>
                  {report.status === 'completato' ? 'Completato' : 'Previsto'}
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-2 text-sm">
                <div>
                  <p className="text-gray-600">Data</p>
                  <p className="font-medium">{report.date}</p>
                </div>
                <div>
                  <p className="text-gray-600">Resa</p>
                  <p className="font-medium">{report.yield}</p>
                </div>
                <div>
                  <p className="text-gray-600">Qualità</p>
                  <p className="font-medium">{report.quality}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Condiviso Con */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            <h2>Condiviso Con</h2>
          </div>
          <Button size="sm">
            <Send className="w-4 h-4 mr-2" />
            Invita
          </Button>
        </div>
        <div className="space-y-3">
          {sharedWith.map((person, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium">
                    {person.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="font-medium">{person.name}</p>
                  <p className="text-sm text-gray-600">{person.role}</p>
                </div>
              </div>
              <Badge variant="secondary">{person.access}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
