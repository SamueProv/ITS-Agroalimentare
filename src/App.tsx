import { useState } from "react";
import { Auth } from "./components/Auth";
import { Dashboard } from "./components/Dashboard";
import { FieldDetail } from "./components/FieldDetail";
import { DroneDetail } from "./components/DroneDetail";
import { SoilMoisture } from "./components/SoilMoisture";
import { DataStorage } from "./components/DataStorage";
import { Plants } from "./components/Plants";
import { Sharing } from "./components/Sharing";
import { Profile } from "./components/Profile";
import { Social } from "./components/Social";
import { Chat } from "./components/Chat";
import { ChatBot } from "./components/ChatBot";
import { WeatherWidget } from "./components/WeatherWidget";
import { AIAnalysis } from "./components/AIAnalysis";
import { Home, Droplets, Database, Sprout, Share2, User, MessageCircle, Moon, Sun, MapPin } from "lucide-react";
import { AgroDataLogo } from "./components/AgroDataLogo";
import { translations, Language } from "./translations";
import { LanguageSelector } from "./components/LanguageSelector";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState("");
  const [isManager, setIsManager] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedField, setSelectedField] = useState<number | null>(null);
  const [selectedDrone, setSelectedDrone] = useState<number | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [showChatBot, setShowChatBot] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState<Language>('it');

  const t = translations[language];

  const handleLogin = (username: string, manager: boolean) => {
    setCurrentUser(username);
    setIsManager(manager);
    setIsAuthenticated(true);
  };

  const handleFieldClick = (fieldId: number) => {
    setSelectedField(fieldId);
    setSelectedDrone(null);
  };

  const handleDroneClick = (droneId: number) => {
    setSelectedDrone(droneId);
  };

  const handleBackFromField = () => {
    setSelectedField(null);
    setSelectedDrone(null);
  };

  const handleBackFromDrone = () => {
    setSelectedDrone(null);
  };

  const handleChatClick = () => {
    setShowChat(true);
    setShowChatBot(false);
  };

  const handleBotClick = () => {
    setShowChatBot(true);
  };

  const handleBackFromChat = () => {
    setShowChat(false);
    setShowChatBot(false);
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  const renderContent = () => {
    // Mostra ChatBot se attivo
    if (showChatBot) {
      return <ChatBot currentUser={currentUser} onBack={handleBackFromChat} language={language} />;
    }

    // Mostra Chat se attiva
    if (showChat) {
      return <Chat currentUser={currentUser} onBack={handleBackFromChat} onBotClick={handleBotClick} />;
    }

    // Se è selezionato un drone, mostra i dettagli del drone
    if (selectedDrone !== null) {
      return <DroneDetail droneId={selectedDrone} onBack={handleBackFromDrone} />;
    }

    // Se è selezionato un campo, mostra i dettagli del campo
    if (selectedField !== null) {
      return <FieldDetail fieldId={selectedField} onBack={handleBackFromField} onDroneClick={handleDroneClick} />;
    }

    // Altrimenti mostra il contenuto basato sul tab attivo
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-4">
            <WeatherWidget language={language} />
            <Dashboard onFieldClick={handleFieldClick} language={language} />
          </div>
        );
      case "moisture":
        return <SoilMoisture language={language} />;
      case "data":
        return (
          <div className="space-y-4">
            <AIAnalysis language={language} />
            <DataStorage language={language} />
          </div>
        );
      case "plants":
        return <Plants language={language} />;
      case "sharing":
        return <Sharing />;
      case "social":
        return <Social currentUser={currentUser} onChatClick={handleChatClick} />;
      case "profile":
        return <Profile language={language} />;
      default:
        return (
          <div className="space-y-4">
            <WeatherWidget language={language} />
            <Dashboard onFieldClick={handleFieldClick} />
          </div>
        );
    }
  };

  const navItems = [
    { id: "moisture", icon: Droplets, label: t.moisture },
    { id: "plants", icon: Sprout, label: t.plants },
    { id: "dashboard", icon: Home, label: t.home },
    { id: "data", icon: Database, label: t.data },
    { id: "sharing", icon: Share2, label: t.share },
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setSelectedField(null);
    setSelectedDrone(null);
    setShowChat(false);
    setShowChatBot(false);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Check if we're on the main dashboard view
  const isMainDashboard = activeTab === "dashboard" && !selectedField && !selectedDrone && !showChat && !showChatBot;

  // Mostra schermata di login se non autenticato
  if (!isAuthenticated) {
    return (
      <div className={isDarkMode ? 'dark' : ''}>
        <div className="fixed top-4 right-4 z-50 flex gap-2 items-center">
          <LanguageSelector currentLanguage={language} onLanguageChange={handleLanguageChange} />
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full bg-card border-2 border-border flex items-center justify-center hover:bg-muted transition-colors shadow-lg"
            title={isDarkMode ? t.lightTheme : t.darkTheme}
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-primary" />
            ) : (
              <Moon className="w-5 h-5 text-primary" />
            )}
          </button>
        </div>
        <Auth onLogin={handleLogin} language={language} />
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-background ${isDarkMode ? 'dark' : ''}`}>
      {/* Header */}
      <header className="bg-card border-b-2 border-border sticky top-0 z-50 px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center shadow-lg p-2 border-2 border-primary/10">
              <AgroDataLogo />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{t.appSubtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <LanguageSelector currentLanguage={language} onLanguageChange={handleLanguageChange} />

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
              title={isDarkMode ? t.lightTheme : t.darkTheme}
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-primary" />
              ) : (
                <Moon className="w-5 h-5 text-primary" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-4 pb-24 max-w-lg mx-auto">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t-2 border-border shadow-lg z-50">
        <div className="max-w-lg mx-auto grid grid-cols-5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`flex flex-col items-center py-3 px-2 transition-colors ${
                  isActive ? "text-primary" : "text-muted-foreground hover:text-accent"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "fill-primary/10" : ""}`} />
                <span className="text-xs mt-1">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Floating Action Buttons - Only show on main dashboard */}
      {isMainDashboard && (
        <>
          <div className="fixed bottom-20 right-4 z-40 flex flex-col gap-3">
            {/* Chat Button */}
            <button
              onClick={handleChatClick}
              className="w-14 h-14 bg-accent rounded-full shadow-lg flex items-center justify-center text-accent-foreground hover:bg-accent/90 transition-colors border-2 border-border"
              title={t.chat}
            >
              <MessageCircle className="w-6 h-6" />
            </button>

            {/* Social Button */}
            <button
              onClick={() => handleTabChange("social")}
              className="w-14 h-14 bg-primary rounded-full shadow-lg flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors"
              title="Social"
            >
              <MapPin className="w-6 h-6" />
            </button>
          </div>

          {/* Profile Button */}
          <div className="fixed bottom-20 left-4 z-40">
            <button
              onClick={() => handleTabChange("profile")}
              className="w-14 h-14 bg-accent rounded-full shadow-lg flex items-center justify-center text-accent-foreground hover:bg-accent/90 transition-colors border-2 border-border"
              title={t.profile}
            >
              <User className="w-6 h-6" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}