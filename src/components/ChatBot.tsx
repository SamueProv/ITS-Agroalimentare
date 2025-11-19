import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { ArrowLeft, Send, Bot, Sparkles } from "lucide-react";
import chatbotImage from "figma:asset/5bc2e3d4e2dcfc45254559e4650690e521750ccd.png";
import { translations, Language } from "../translations";

interface ChatBotProps {
  currentUser: string;
  onBack: () => void;
  language: Language;
}

interface Message {
  id: number;
  content: string;
  isBot: boolean;
  time: string;
  suggestions?: string[];
}

export function ChatBot({ currentUser, onBack, language }: ChatBotProps) {
  const t = translations[language];
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      content: "Ciao! Sono il tuo assistente AI agricolo. Posso aiutarti con domande su coltivazioni, irrigazione, droni, analisi del terreno e molto altro. Come posso aiutarti oggi?",
      isBot: true,
      time: new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" }),
      suggestions: [
        "Come migliorare la resa del raccolto?",
        "Quando irrigare i campi?",
        "Come usare i droni per il monitoraggio?",
        "Consigli sull'analisi del terreno"
      ]
    }
  ]);

  const botResponses: Record<string, string> = {
    // Irrigazione
    "irrigazione": "L'irrigazione ottimale dipende da diversi fattori:\n\n🌱 Tipo di coltura\n💧 Umidità del terreno (45-75% è ideale)\n☀️ Condizioni meteo\n🌡️ Temperatura\n\nTi consiglio di:\n- Irrigare nelle ore fresche (mattino o sera)\n- Monitorare l'umidità con i sensori\n- Usare sistemi a goccia per efficienza\n- Evitare ristagni d'acqua",
    "irrigare": "Il momento migliore per irrigare è quando l'umidità del terreno scende sotto il 45%. Usa i dati dei tuoi droni per monitorare le zone che necessitano acqua. L'irrigazione a goccia nelle prime ore del mattino (5-7) o la sera (18-20) riduce l'evaporazione del 30%.",
    
    // Droni
    "drone": "I droni agricoli sono perfetti per:\n\n📸 Scansione multispettrale dei campi\n🌡️ Rilevamento termico\n💧 Monitoraggio umidità\n🌿 Analisi salute piante\n📊 Mappatura terreno\n\nConsiglio di programmare voli ogni 3-5 giorni per un monitoraggio ottimale. La quota ideale è 30-50 metri per analisi dettagliate.",
    "droni": "I droni sono essenziali per l'agricoltura di precisione! Possono ridurre i costi del 20% e aumentare la resa del 15%. Ti suggerisco di:\n\n1. Volare al mattino presto o al tramonto\n2. Mantenere quota costante di 40m\n3. Usare sensori multispettrali\n4. Analizzare i dati ogni settimana",
    
    // Raccolto
    "raccolto": "Per ottimizzare il raccolto:\n\n📅 Pianifica in base al calendario agricolo\n🌾 Monitora la maturazione con analisi visive\n☁️ Controlla le previsioni meteo\n🚜 Prepara macchinari in anticipo\n\nUn raccolto tempestivo può aumentare la qualità del 25%. I droni possono aiutarti a identificare le zone pronte per la raccolta.",
    "resa": "Per migliorare la resa:\n\n1. Analisi del terreno pre-semina\n2. Rotazione delle colture\n3. Fertilizzazione mirata\n4. Irrigazione di precisione\n5. Monitoraggio costante con droni\n6. Controllo preventivo dei parassiti\n\nL'agricoltura di precisione può aumentare la resa del 20-30%.",
    
    // Terreno
    "terreno": "L'analisi del terreno è fondamentale! Dovresti controllare:\n\n🧪 pH del suolo (ideale 6-7)\n🌱 Nutrienti (N, P, K)\n💧 Capacità di ritenzione idrica\n🪨 Composizione (argilla, sabbia, limo)\n\nFai analisi ogni 6 mesi e usa i dati per pianificare fertilizzazione e irrigazione mirate.",
    "suolo": "Il suolo sano è la base per raccolti abbondanti. Mantieni:\n\n• Materia organica 3-5%\n• pH neutro o leggermente acido\n• Buon drenaggio\n• Rotazione colture per non impoverire il terreno\n\nI sensori dei droni possono mappare le variazioni del suolo.",
    
    // Malattie
    "malattia": "Per prevenire malattie delle piante:\n\n🔍 Ispezioni regolari (usa i droni!)\n🌱 Varietà resistenti\n💨 Buona circolazione d'aria\n💧 Evita eccesso d'acqua\n🧹 Rimuovi piante infette\n\nL'imaging multispettrale dei droni può rilevare malattie 2 settimane prima dei sintomi visibili.",
    "parassiti": "Contro i parassiti:\n\n1. Monitoraggio preventivo con droni\n2. Trappole e feromoni\n3. Predatori naturali\n4. Rotazione colture\n5. Trattamenti mirati solo dove serve\n\nL'agricoltura di precisione riduce l'uso di pesticidi del 40%.",
    
    // Fertilizzazione
    "fertilizzante": "La fertilizzazione di precisione:\n\n📊 Analizza il terreno prima\n🎯 Applica solo dove serve\n⏰ Rispetta i tempi giusti\n💧 Combina con irrigazione\n\nI droni possono creare mappe di variabilità per applicazioni mirate, riducendo sprechi del 30% e aumentando efficacia del 25%.",
    
    // Meteo
    "meteo": "Il meteo influenza molto l'agricoltura:\n\n☀️ Sole: ideale per raccolto\n🌧️ Pioggia: risparmio irrigazione\n❄️ Gelo: proteggi le colture\n💨 Vento forte: evita trattamenti\n\nMonitora sempre le previsioni a 7 giorni e pianifica di conseguenza. I sensori dei droni possono misurare microclimi.",
    
    // Generale
    "aiuto": "Posso aiutarti con:\n\n🌾 Gestione colture\n💧 Irrigazione ottimale\n🚁 Uso droni agricoli\n🌱 Analisi terreno\n📊 Interpretazione dati\n🐛 Controllo parassiti\n🌡️ Condizioni meteo\n\nFammi una domanda specifica!",
    "grazie": "Prego! Sono qui per aiutarti a ottimizzare la tua produzione agricola. Se hai altre domande, non esitare! 🌾",
  };

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Cerca corrispondenze nelle chiavi
    for (const [key, response] of Object.entries(botResponses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }
    
    // Risposta default
    return "Interessante domanda! Posso darti consigli su:\n\n🌾 Gestione colture e raccolto\n💧 Irrigazione e umidità terreno\n🚁 Utilizzo droni agricoli\n🌱 Analisi e cura del suolo\n🐛 Prevenzione parassiti e malattie\n🧪 Fertilizzazione di precisione\n\nProva a farmi una domanda più specifica su uno di questi argomenti!";
  };

  const handleSend = (text?: string) => {
    const messageText = text || message;
    if (!messageText.trim()) return;

    const now = new Date();
    const timeString = now.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });

    // Aggiungi messaggio utente
    const userMessage: Message = {
      id: messages.length + 1,
      content: messageText,
      isBot: false,
      time: timeString
    };

    setMessages(prev => [...prev, userMessage]);
    setMessage("");

    // Simula typing e risposta bot
    setTimeout(() => {
      const botMessage: Message = {
        id: messages.length + 2,
        content: getBotResponse(messageText),
        isBot: true,
        time: new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" }),
        suggestions: getRelevantSuggestions(messageText)
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const getRelevantSuggestions = (userMessage: string): string[] => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes("irrigazione") || lowerMessage.includes("acqua")) {
      return [
        "Quando è il momento migliore per irrigare?",
        "Come ridurre il consumo d'acqua?",
        "Sistemi di irrigazione a goccia"
      ];
    }
    
    if (lowerMessage.includes("drone") || lowerMessage.includes("droni")) {
      return [
        "Quale altitudine per i voli?",
        "Frequenza delle scansioni",
        "Tipi di sensori utili"
      ];
    }
    
    if (lowerMessage.includes("raccolto") || lowerMessage.includes("resa")) {
      return [
        "Come aumentare la produzione?",
        "Quando raccogliere?",
        "Tecniche di conservazione"
      ];
    }
    
    return [
      "Analisi del terreno",
      "Controllo parassiti",
      "Previsioni meteo",
      "Fertilizzazione ottimale"
    ];
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] pb-20">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b-2 border-border">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <Avatar className="w-12 h-12">
          <AvatarImage src={chatbotImage} alt="AI Assistant" className="object-cover" />
          <AvatarFallback className="bg-primary text-primary-foreground">
            <Bot className="w-6 h-6" />
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-medium">{t.chatbot}</p>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-primary rounded-full" />
            <p className="text-sm text-muted-foreground">{t.alwaysOnline}</p>
          </div>
        </div>
        <Badge className="bg-primary text-primary-foreground">
          <Sparkles className="w-3 h-3 mr-1" />
          AI
        </Badge>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 py-4">
        {messages.map((msg) => (
          <div key={msg.id}>
            <div className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}>
              {msg.isBot && (
                <Avatar className="w-10 h-10 mr-2 mt-1">
                  <AvatarImage src={chatbotImage} alt="AI Assistant" className="object-cover" />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={`max-w-[80%] rounded-lg p-3 ${
                  msg.isBot
                    ? "bg-card border-2 border-border"
                    : "bg-primary text-primary-foreground"
                }`}
              >
                <p className="text-sm whitespace-pre-line">{msg.content}</p>
                <p className={`text-xs mt-1 ${msg.isBot ? "text-muted-foreground" : "text-primary-foreground/70"}`}>
                  {msg.time}
                </p>
              </div>
            </div>
            
            {/* Suggestions */}
            {msg.isBot && msg.suggestions && (
              <div className="ml-10 mt-2 space-y-2">
                {msg.suggestions.map((suggestion, idx) => (
                  <Button
                    key={idx}
                    variant="outline"
                    size="sm"
                    onClick={() => handleSend(suggestion)}
                    className="text-xs border-border hover:bg-primary hover:text-primary-foreground"
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2 pt-4 border-t-2 border-border">
        <Input
          placeholder={t.askAgriculture}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          className="bg-input-background border-border text-[rgb(130,86,66)]"
        />
        <Button onClick={() => handleSend()} disabled={!message.trim()} className="bg-primary hover:bg-primary/90">
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
