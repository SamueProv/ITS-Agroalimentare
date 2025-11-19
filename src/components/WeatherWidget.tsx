import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Cloud, Droplets, Wind, Sun, CloudRain, CloudSnow, CloudDrizzle, Eye, Gauge, Zap, MapPin, Search } from "lucide-react";
import { translations, Language } from "../translations";
import { motion } from "motion/react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

interface WeatherWidgetProps {
  language: Language;
}

interface WeatherData {
  temperature: number;
  feelsLike: number;
  condition: string;
  description: string;
  humidity: number;
  wind: number;
  precipitation: number;
  pressure: number;
  visibility: number;
  uvIndex: number;
  icon: string;
}

interface ForecastDay {
  day: string;
  temp: number;
  tempMin: number;
  tempMax: number;
  icon: string;
  precipitation: number;
  description: string;
}

export function WeatherWidget({ language }: WeatherWidgetProps) {
  const t = translations[language];
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState("Milan, IT");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [coordinates, setCoordinates] = useState<{ lat: number; lon: number }>({ lat: 45.4642, lon: 9.1900 }); // Default: Milano

  // Reverse geocoding per ottenere il nome della località dalle coordinate
  const reverseGeocode = async (lat: number, lon: number) => {
    try {
      // Simulazione per demo - usa un servizio di geocoding gratuito
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
          {
            headers: {
              'User-Agent': 'AgroData Weather App'
            }
          }
        );
        
        if (!response.ok) {
          throw new Error('Geocoding fallito');
        }
        
        const data = await response.json();
        if (data && data.address) {
          const city = data.address.city || data.address.town || data.address.village || data.address.county || data.address.state;
          const country = data.address.country_code?.toUpperCase() || '';
          if (city) {
            setLocation(`${city}${country ? ', ' + country : ''}`);
          }
        }
      } catch (geoError) {
        console.log("Reverse geocoding fallito, uso coordinate");
        setLocation(`${lat.toFixed(2)}°, ${lon.toFixed(2)}°`);
      }
    } catch (error) {
      console.error("Errore nel reverse geocoding:", error);
      setLocation(`${lat.toFixed(2)}°, ${lon.toFixed(2)}°`);
    }
  };

  // Funzione per simulare dati meteo realistici
  const simulateWeatherData = () => {
    // Simula dati meteo realistici basati su orario e stagione
    const hour = new Date().getHours();
    const month = new Date().getMonth();
    const isSummer = month >= 5 && month <= 8;
    const baseTemp = isSummer ? 28 : 15;
    const variation = Math.sin((hour - 6) / 12 * Math.PI) * 5;
    
    setCurrentWeather({
      temperature: Math.round(baseTemp + variation),
      feelsLike: Math.round(baseTemp + variation + 2),
      condition: hour > 6 && hour < 18 ? "Clear" : "Clear Night",
      description: t.clear,
      humidity: 65,
      wind: 12,
      precipitation: 10,
      pressure: 1013,
      visibility: 10,
      uvIndex: hour > 10 && hour < 16 ? 7 : 2,
      icon: "01d"
    });

    const weekDays = [
      t.today, t.monday, t.tuesday, t.wednesday, t.thursday, t.friday, t.saturday, t.sunday
    ];
    const today = new Date().getDay();
    
    setForecast([
      { 
        day: weekDays[0], 
        temp: Math.round(baseTemp), 
        tempMin: Math.round(baseTemp - 3),
        tempMax: Math.round(baseTemp + 3),
        icon: "01d", 
        precipitation: 10,
        description: t.clear
      },
      { 
        day: weekDays[(today + 1) % 7 + 1], 
        temp: Math.round(baseTemp + 2), 
        tempMin: Math.round(baseTemp - 1),
        tempMax: Math.round(baseTemp + 5),
        icon: "01d", 
        precipitation: 5,
        description: t.clear
      },
      { 
        day: weekDays[(today + 2) % 7 + 1], 
        temp: Math.round(baseTemp - 2), 
        tempMin: Math.round(baseTemp - 5),
        tempMax: Math.round(baseTemp + 1),
        icon: "10d", 
        precipitation: 80,
        description: t.rainy
      },
      { 
        day: weekDays[(today + 3) % 7 + 1], 
        temp: Math.round(baseTemp - 4), 
        tempMin: Math.round(baseTemp - 7),
        tempMax: Math.round(baseTemp - 1),
        icon: "10d", 
        precipitation: 60,
        description: t.rainy
      },
      { 
        day: weekDays[(today + 4) % 7 + 1], 
        temp: Math.round(baseTemp + 1), 
        tempMin: Math.round(baseTemp - 2),
        tempMax: Math.round(baseTemp + 4),
        icon: "02d", 
        precipitation: 20,
        description: t.partlyCloudy
      },
    ]);
    
    setLoading(false);
  };

  // Funzione per cercare e aggiornare il meteo per una località
  const searchLocation = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    setLoading(true);
    
    try {
      const API_KEY = 'YOUR_API_KEY_HERE';
      
      // In produzione, decommenta:
      /*
      const geoResponse = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(searchQuery)}&limit=1&appid=${API_KEY}`
      );
      const geoData = await geoResponse.json();
      if (geoData.length > 0) {
        const { lat, lon, name, country } = geoData[0];
        setLocation(`${name}, ${country}`);
        setCoordinates({ lat, lon });
        await fetchWeatherData(lat, lon);
      }
      */
      
      // Simulazione per demo usando Nominatim
      const geoResponse = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQuery)}&format=json&limit=1`
      );
      const geoData = await geoResponse.json();
      if (geoData.length > 0) {
        const { lat, lon, display_name } = geoData[0];
        setLocation(display_name.split(',').slice(0, 2).join(','));
        setCoordinates({ lat: parseFloat(lat), lon: parseFloat(lon) });
      }
      
      // Simulazione dati meteo
      simulateWeatherData();
      setSearchQuery("");
    } catch (error) {
      console.error("Errore nella ricerca della località:", error);
      simulateWeatherData();
    } finally {
      setIsSearching(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      searchLocation();
    }
  };

  // Funzione per ottenere dati meteo reali da OpenWeatherMap API
  const fetchWeatherData = async (lat: number, lon: number) => {
    try {
      // Usa dati simulati per la demo
      // Per abilitare l'API reale OpenWeatherMap:
      // 1. Ottieni una chiave API gratuita da https://openweathermap.org/api
      // 2. Decommentare il blocco sotto e sostituire YOUR_API_KEY_HERE con la tua chiave
      // 3. Commentare la chiamata simulateWeatherData() alla fine di questa funzione
      
      simulateWeatherData();
    } catch (error) {
      console.error("Errore nel recupero dei dati meteo:", error);
      simulateWeatherData();
    }
  };

  // Carica i dati meteo all'avvio e quando cambia la lingua
  useEffect(() => {
    fetchWeatherData(coordinates.lat, coordinates.lon);
    
    // Aggiorna i dati meteo ogni 30 minuti
    const interval = setInterval(() => {
      fetchWeatherData(coordinates.lat, coordinates.lon);
    }, 30 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, [coordinates, language]);

  const getWeatherIcon = (iconCode: string, size: "small" | "large" = "large") => {
    const iconSize = size === "large" ? "w-20 h-20" : "w-10 h-10";
    const hour = new Date().getHours();
    const isDaytime = hour > 6 && hour < 18;

    // Mappa icone OpenWeatherMap
    const iconMap: { [key: string]: JSX.Element } = {
      "01d": <Sun className={`${iconSize} text-yellow-400 drop-shadow-lg`} />,
      "01n": <Sun className={`${iconSize} text-slate-300`} />,
      "02d": <Cloud className={`${iconSize} text-slate-400`} />,
      "02n": <Cloud className={`${iconSize} text-slate-500`} />,
      "03d": <Cloud className={`${iconSize} text-slate-500`} />,
      "03n": <Cloud className={`${iconSize} text-slate-600`} />,
      "04d": <Cloud className={`${iconSize} text-slate-600`} />,
      "09d": <CloudDrizzle className={`${iconSize} text-blue-500`} />,
      "10d": <CloudRain className={`${iconSize} text-blue-600`} />,
      "11d": <Zap className={`${iconSize} text-yellow-500`} />,
      "13d": <CloudSnow className={`${iconSize} text-blue-300`} />,
    };

    return iconMap[iconCode] || (isDaytime ? 
      <Sun className={`${iconSize} text-yellow-400`} /> : 
      <Cloud className={`${iconSize} text-slate-400`} />
    );
  };

  if (loading) {
    return (
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-800 dark:to-slate-900 border-none shadow-xl">
        <div className="flex items-center justify-center h-64">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          >
            <Cloud className="w-12 h-12 text-primary" />
          </motion.div>
        </div>
      </Card>
    );
  }

  if (!currentWeather) return null;

  return (
    <Card className="p-6 bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 dark:from-slate-800 dark:via-slate-850 dark:to-slate-900 border-none shadow-2xl overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-200/20 dark:bg-yellow-500/10 rounded-full blur-3xl -z-0"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-200/20 dark:bg-blue-500/10 rounded-full blur-3xl -z-0"></div>
      
      <div className="relative z-10">
        {/* Header */}
        <motion.div 
          className="flex items-center gap-3 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl shadow-lg">
            <Cloud className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{location}</p>
          </div>
        </motion.div>

        {/* Search Bar */}
        <motion.div 
          className="flex items-center gap-3 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl shadow-lg">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <Input
              type="text"
              placeholder={t.searchLocation}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full"
            />
          </div>
          <Button
            onClick={searchLocation}
            disabled={isSearching}
            className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl shadow-lg"
          >
            <Search className="w-6 h-6 text-white" />
          </Button>
        </motion.div>

        {/* Current Weather - Hero Section */}
        <motion.div 
          className="mb-8 p-6 bg-white/50 dark:bg-slate-800/50 rounded-3xl backdrop-blur-sm shadow-xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-2">{t.currentConditions}</p>
              <div className="flex items-baseline gap-2">
                <motion.span 
                  className="text-6xl bg-gradient-to-br from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  {currentWeather.temperature}°
                </motion.span>
                <span className="text-2xl text-muted-foreground">C</span>
              </div>
              <p className="text-muted-foreground mt-2">
                {t.feelsLike} {currentWeather.feelsLike}°C
              </p>
              <p className="mt-3 text-lg">{currentWeather.description}</p>
            </div>
            
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ 
                type: "spring", 
                stiffness: 200, 
                damping: 15,
                delay: 0.2 
              }}
            >
              {getWeatherIcon(currentWeather.icon, "large")}
            </motion.div>
          </div>
        </motion.div>

        {/* Weather Details Grid */}
        <motion.div 
          className="grid grid-cols-3 gap-3 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.div 
            className="text-center p-4 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/50 dark:to-blue-800/50 rounded-2xl shadow-lg backdrop-blur-sm"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Droplets className="w-5 h-5 mx-auto mb-2 text-blue-600 dark:text-blue-400" />
            <p className="text-xs text-muted-foreground mb-1">{t.humidity}</p>
            <p className="font-semibold">{currentWeather.humidity}%</p>
          </motion.div>

          <motion.div 
            className="text-center p-4 bg-gradient-to-br from-cyan-100 to-cyan-200 dark:from-cyan-900/50 dark:to-cyan-800/50 rounded-2xl shadow-lg backdrop-blur-sm"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Wind className="w-5 h-5 mx-auto mb-2 text-cyan-600 dark:text-cyan-400" />
            <p className="text-xs text-muted-foreground mb-1">{t.wind}</p>
            <p className="font-semibold">{currentWeather.wind} km/h</p>
          </motion.div>

          <motion.div 
            className="text-center p-4 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/50 dark:to-indigo-800/50 rounded-2xl shadow-lg backdrop-blur-sm"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <CloudRain className="w-5 h-5 mx-auto mb-2 text-indigo-600 dark:text-indigo-400" />
            <p className="text-xs text-muted-foreground mb-1">{t.precipitation}</p>
            <p className="font-semibold">{currentWeather.precipitation}%</p>
          </motion.div>
        </motion.div>

        {/* Additional Weather Info */}
        <motion.div 
          className="grid grid-cols-3 gap-3 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <motion.div 
            className="text-center p-3 bg-white/40 dark:bg-slate-800/40 rounded-xl backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
          >
            <Eye className="w-4 h-4 mx-auto mb-1 text-slate-600 dark:text-slate-400" />
            <p className="text-xs text-muted-foreground">{t.visibility}</p>
            <p className="text-sm">{currentWeather.visibility} km</p>
          </motion.div>

          <motion.div 
            className="text-center p-3 bg-white/40 dark:bg-slate-800/40 rounded-xl backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
          >
            <Gauge className="w-4 h-4 mx-auto mb-1 text-slate-600 dark:text-slate-400" />
            <p className="text-xs text-muted-foreground">{t.pressure}</p>
            <p className="text-sm">{currentWeather.pressure} mb</p>
          </motion.div>

          <motion.div 
            className="text-center p-3 bg-white/40 dark:bg-slate-800/40 rounded-xl backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
          >
            <Sun className="w-4 h-4 mx-auto mb-1 text-yellow-600 dark:text-yellow-400" />
            <p className="text-xs text-muted-foreground">{t.uvIndex}</p>
            <p className="text-sm">{currentWeather.uvIndex}</p>
          </motion.div>
        </motion.div>

        {/* 5-Day Forecast */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="text-sm mb-4 flex items-center gap-2">
            <span className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
              <Cloud className="w-4 h-4 text-white" />
            </span>
            {t.dayForecast}
          </p>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {forecast.map((day, index) => (
              <motion.div
                key={index}
                className="flex-shrink-0 text-center p-4 bg-gradient-to-br from-white/60 to-white/40 dark:from-slate-800/60 dark:to-slate-800/40 rounded-2xl min-w-[100px] backdrop-blur-sm shadow-lg border border-white/20"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.08, 
                  y: -8,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                }}
              >
                <p className="text-xs mb-3 font-medium">{day.day}</p>
                <div className="flex items-center justify-center h-10">
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    {getWeatherIcon(day.icon, "small")}
                  </motion.div>
                </div>
                <p className="mt-3 text-lg">{day.temp}°</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {day.tempMin}° / {day.tempMax}°
                </p>
                <div className="mt-2 flex items-center justify-center gap-1">
                  <Droplets className="w-3 h-3 text-blue-500" />
                  <p className="text-xs text-blue-600 dark:text-blue-400">{day.precipitation}%</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Card>
  );
}