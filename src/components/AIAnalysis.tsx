import { useState } from "react";
import { Card } from "./ui/card";
import { Brain, Upload, TrendingUp, AlertTriangle, CheckCircle, Loader2, Camera, FileText } from "lucide-react";
import { translations, Language } from "../translations";

interface AIAnalysisProps {
  language: Language;
}

export function AIAnalysis({ language }: AIAnalysisProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  
  const t = translations[language];

  const handleUpload = () => {
    setIsAnalyzing(true);
    setAnalysisComplete(false);
    
    // Simula analisi AI
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
    }, 3000);
  };

  const aiRecommendations = [
    {
      type: "success",
      icon: CheckCircle,
      title: language === 'it' ? "Salute delle Piante Ottimale" : "Optimal Plant Health",
      description: language === 'it' 
        ? "Le colture mostrano una crescita sana. Continua con il regime attuale."
        : "Crops showing healthy growth. Continue with current regime.",
    },
    {
      type: "warning",
      icon: AlertTriangle,
      title: language === 'it' ? "Irrigazione Consigliata" : "Irrigation Recommended",
      description: language === 'it'
        ? "Settore Nord-Est mostra stress idrico. Aumentare irrigazione del 15%."
        : "North-East sector showing water stress. Increase irrigation by 15%.",
    },
    {
      type: "info",
      icon: TrendingUp,
      title: language === 'it' ? "Previsione Raccolto" : "Harvest Forecast",
      description: language === 'it'
        ? "Raccolto previsto in 18-21 giorni. Resa stimata: +12% rispetto alla media."
        : "Harvest expected in 18-21 days. Estimated yield: +12% above average.",
    },
  ];

  const getIconColor = (type: string) => {
    switch (type) {
      case "success": return "text-green-600";
      case "warning": return "text-yellow-600";
      case "info": return "text-blue-600";
      default: return "text-gray-600";
    }
  };

  const getBgColor = (type: string) => {
    switch (type) {
      case "success": return "bg-green-50";
      case "warning": return "bg-yellow-50";
      case "info": return "bg-blue-50";
      default: return "bg-gray-50";
    }
  };

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-primary" />
          <h2>{t.aiAnalysis}</h2>
        </div>

        <p className="text-sm text-muted-foreground mb-4">
          {t.dataProcessing}
        </p>

        {/* Upload Section */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button
            onClick={handleUpload}
            className="flex flex-col items-center justify-center gap-2 p-4 border-2 border-dashed border-border rounded-lg hover:border-primary hover:bg-muted transition-colors"
          >
            <Camera className="w-6 h-6 text-primary" />
            <span className="text-sm">
              {language === 'it' ? 'Carica Immagini' : 'Upload Images'}
            </span>
          </button>

          <button
            onClick={handleUpload}
            className="flex flex-col items-center justify-center gap-2 p-4 border-2 border-dashed border-border rounded-lg hover:border-primary hover:bg-muted transition-colors"
          >
            <FileText className="w-6 h-6 text-primary" />
            <span className="text-sm">
              {language === 'it' ? 'Carica Dati' : 'Upload Data'}
            </span>
          </button>
        </div>

        {/* Analysis Status */}
        {isAnalyzing && (
          <div className="flex items-center justify-center gap-3 p-4 bg-primary/10 rounded-lg">
            <Loader2 className="w-5 h-5 text-primary animate-spin" />
            <span className="text-primary">{t.analyzing}</span>
          </div>
        )}
      </Card>

      {/* AI Recommendations */}
      {analysisComplete && (
        <div className="space-y-3">
          <h3 className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            {t.recommendations}
          </h3>

          {aiRecommendations.map((rec, index) => {
            const Icon = rec.icon;
            return (
              <Card key={index} className={`p-4 ${getBgColor(rec.type)}`}>
                <div className="flex gap-3">
                  <Icon className={`w-5 h-5 flex-shrink-0 ${getIconColor(rec.type)}`} />
                  <div>
                    <h4 className="mb-1">{rec.title}</h4>
                    <p className="text-sm text-muted-foreground">{rec.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Stats */}
      <Card className="p-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-2xl text-primary">127</p>
            <p className="text-xs text-muted-foreground">
              {language === 'it' ? 'Analisi Completate' : 'Analyses Completed'}
            </p>
          </div>
          <div className="text-center">
            <p className="text-2xl text-primary">98.5%</p>
            <p className="text-xs text-muted-foreground">
              {language === 'it' ? 'Precisione AI' : 'AI Accuracy'}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
