import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { Database, HardDrive, Cloud, TrendingUp } from "lucide-react";
import { translations, Language } from "../translations";

interface DataStorageProps {
  language: Language;
}

export function DataStorage({ language }: DataStorageProps) {
  const t = translations[language];
  
  const storageData = {
    total: 500, // GB
    used: 342,
    images: 180,
    videos: 120,
    reports: 42,
  };

  const recentData = [
    { date: "07 Nov 2025", type: "Scansione Campo Nord", size: "2.4 GB", status: t.completed },
    { date: "06 Nov 2025", type: "Analisi Multispettrale", size: "1.8 GB", status: t.completed },
    { date: "05 Nov 2025", type: "Video Ispezione", size: "3.2 GB", status: t.completed },
    { date: "04 Nov 2025", type: "Mappe Termiche", size: "1.5 GB", status: t.completed },
  ];

  const analytics = [
    { label: t.totalFlights, value: "247", trend: "+12%" },
    { label: t.flightHours, value: "156", trend: "+8%" },
    { label: t.areaCovered, value: "340 ha", trend: "+15%" },
    { label: t.analysesCompleted, value: "89", trend: "+22%" },
  ];

  const percentageUsed = (storageData.used / storageData.total) * 100;

  return (
    <div className="space-y-4 pb-20">
      {/* Storage Overview */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <HardDrive className="w-5 h-5 text-blue-600" />
          <h2>{t.storageSpace}</h2>
        </div>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-600">{t.used}</span>
              <span className="font-medium">{storageData.used} GB / {storageData.total} GB</span>
            </div>
            <Progress value={percentageUsed} className="h-3" />
          </div>
          
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <Database className="w-5 h-5 text-blue-600 mx-auto mb-1" />
              <p className="text-sm text-gray-600">{t.images}</p>
              <p className="font-medium">{storageData.images} GB</p>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <Database className="w-5 h-5 text-purple-600 mx-auto mb-1" />
              <p className="text-sm text-gray-600">{t.videos}</p>
              <p className="font-medium">{storageData.videos} GB</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <Database className="w-5 h-5 text-green-600 mx-auto mb-1" />
              <p className="text-sm text-gray-600">{t.reports}</p>
              <p className="font-medium">{storageData.reports} GB</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Analytics */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          <h2>{t.statistics}</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {analytics.map((stat) => (
            <div key={stat.label} className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">{stat.label}</p>
              <p className="text-xl font-medium mt-1">{stat.value}</p>
              <p className="text-sm text-green-600">{stat.trend}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Data */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <Cloud className="w-5 h-5 text-blue-600" />
          <h2>{t.recentData}</h2>
        </div>
        <div className="space-y-3">
          {recentData.map((data, index) => (
            <div key={index} className="flex justify-between items-start p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">{data.type}</p>
                <p className="text-sm text-gray-600">{data.date}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">{data.size}</p>
                <p className="text-sm text-green-600">{data.status}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}