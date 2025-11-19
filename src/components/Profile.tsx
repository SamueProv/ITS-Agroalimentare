import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Settings, MapPin, Calendar, Bell, Heart, MessageCircle, Share2 } from "lucide-react";
import { translations, Language } from "../translations";

interface ProfileProps {
  language: Language;
}

export function Profile({ language }: ProfileProps) {
  const t = translations[language];
  
  const userInfo = {
    name: "Giovanni Agricola",
    role: t.owner,
    location: "Lombardia, Italia",
    joined: language === 'en' ? "March 2024" : language === 'es' ? "Marzo 2024" : "Marzo 2024",
    fields: 4,
    totalArea: "143 ha"
  };

  const posts = [
    {
      id: 1,
      date: "5 Nov 2025",
      content: language === 'en' 
        ? "Great season for wheat! The yield is 15% above expectations. The drones did an excellent job monitoring."
        : language === 'es'
        ? "¡Gran temporada para el trigo! El rendimiento supera las expectativas en un 15%. Los drones hicieron un trabajo excelente en el monitoreo."
        : "Ottima stagione per il grano! La resa è superiore alle aspettative del 15%. I droni hanno fatto un lavoro eccellente nel monitoraggio.",
      likes: 24,
      comments: 7,
      image: true
    },
    {
      id: 2,
      date: "2 Nov 2025",
      content: language === 'en'
        ? "Implemented new smart irrigation system in the South Field. The results are promising!"
        : language === 'es'
        ? "Implementado nuevo sistema de riego inteligente en el Campo Sur. ¡Los resultados son prometedores!"
        : "Implementato nuovo sistema di irrigazione intelligente nel Campo Sud. I risultati sono promettenti!",
      likes: 18,
      comments: 5,
      image: false
    },
    {
      id: 3,
      date: "28 Ott 2025",
      content: language === 'en'
        ? "Multispectral analysis completed on all fields. Identified some areas that need attention."
        : language === 'es'
        ? "Análisis multiespectral completado en todos los campos. Identificadas algunas áreas que necesitan atención."
        : "Analisi multispettrale completata su tutti i campi. Identificate alcune aree che necessitano attenzione.",
      likes: 31,
      comments: 12,
      image: true
    },
  ];

  const notifications = [
    {
      id: 1,
      type: "alert",
      title: language === 'en' ? "Low Humidity Detected" : language === 'es' ? "Baja Humedad Detectada" : "Bassa Umidità Rilevata",
      message: language === 'en' 
        ? "South Field requires irrigation within 24 hours"
        : language === 'es'
        ? "Campo Sur requiere riego dentro de 24 horas"
        : "Campo Sud richiede irrigazione entro 24 ore",
      time: language === 'en' ? "2 hours ago" : language === 'es' ? "hace 2 horas" : "2 ore fa",
      read: false
    },
    {
      id: 2,
      type: "success",
      title: language === 'en' ? "Scan Completed" : language === 'es' ? "Escaneo Completado" : "Scansione Completata",
      message: language === 'en'
        ? "Drone A1 completed the North Field scan"
        : language === 'es'
        ? "Drone A1 completó el escaneo del Campo Norte"
        : "Drone A1 ha completato la scansione del Campo Nord",
      time: language === 'en' ? "5 hours ago" : language === 'es' ? "hace 5 horas" : "5 ore fa",
      read: false
    },
    {
      id: 3,
      type: "info",
      title: language === 'en' ? "Weekly Report Ready" : language === 'es' ? "Informe Semanal Listo" : "Report Settimanale Pronto",
      message: language === 'en'
        ? "Your weekly report is available for download"
        : language === 'es'
        ? "Tu informe semanal está disponible para descargar"
        : "Il tuo report settimanale è disponibile per il download",
      time: language === 'en' ? "1 day ago" : language === 'es' ? "hace 1 día" : "1 giorno fa",
      read: true
    },
    {
      id: 4,
      type: "warning",
      title: language === 'en' ? "Low Battery" : language === 'es' ? "Batería Baja" : "Batteria Bassa",
      message: language === 'en' ? "Drone C3 needs recharging" : language === 'es' ? "Drone C3 necesita recarga" : "Drone C3 necessita ricarica",
      time: language === 'en' ? "1 day ago" : language === 'es' ? "hace 1 día" : "1 giorno fa",
      read: true
    },
    {
      id: 5,
      type: "info",
      title: language === 'en' ? "New Comment" : language === 'es' ? "Nuevo Comentario" : "Nuovo Commento",
      message: language === 'en'
        ? "Marco Rossi commented on your post"
        : language === 'es'
        ? "Marco Rossi comentó tu publicación"
        : "Marco Rossi ha commentato il tuo post",
      time: language === 'en' ? "2 days ago" : language === 'es' ? "hace 2 días" : "2 giorni fa",
      read: true
    },
  ];

  const getNotificationIcon = (type: string) => {
    const colors = {
      alert: "bg-red-100 text-red-600",
      success: "bg-green-100 text-green-600",
      warning: "bg-yellow-100 text-yellow-600",
      info: "bg-blue-100 text-blue-600"
    };
    return colors[type as keyof typeof colors] || colors.info;
  };

  return (
    <div className="pb-20">
      <Tabs defaultValue="profilo" className="w-full">
        <TabsList className="w-full grid grid-cols-3">
          <TabsTrigger value="profilo">{t.profile}</TabsTrigger>
          <TabsTrigger value="post">{t.posts}</TabsTrigger>
          <TabsTrigger value="avvisi">{t.alerts}</TabsTrigger>
        </TabsList>

        {/* Tab Profilo */}
        <TabsContent value="profilo" className="space-y-4 mt-4">
          <Card className="p-4">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <Avatar className="w-20 h-20">
                  <AvatarFallback className="bg-blue-600 text-white text-2xl">
                    {userInfo.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2>{userInfo.name}</h2>
                  <p className="text-gray-600">{userInfo.role}</p>
                </div>
              </div>
              <Button size="sm" variant="outline">
                <Settings className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{userInfo.location}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{t.memberSince} {userInfo.joined}</span>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="mb-3">{t.statistics}</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-blue-50 rounded-lg text-center">
                <p className="text-2xl font-medium text-blue-600">{userInfo.fields}</p>
                <p className="text-sm text-gray-600">{t.fields}</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg text-center">
                <p className="text-2xl font-medium text-green-600">{userInfo.totalArea}</p>
                <p className="text-sm text-gray-600">{t.totalArea}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="mb-3">{t.quickSettings}</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Bell className="w-4 h-4 mr-2" />
                {t.notifications}
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Settings className="w-4 h-4 mr-2" />
                {t.preferences}
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Tab Post */}
        <TabsContent value="post" className="space-y-4 mt-4">
          {posts.map((post) => (
            <Card key={post.id} className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-blue-600 text-white">
                    {userInfo.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{userInfo.name}</p>
                  <p className="text-sm text-gray-600">{post.date}</p>
                </div>
              </div>

              <p className="mb-3">{post.content}</p>

              {post.image && (
                <div className="w-full h-48 bg-gradient-to-br from-green-100 to-green-50 rounded-lg mb-3 flex items-center justify-center">
                  <p className="text-gray-400 text-sm">
                    {language === 'en' ? 'Field image' : language === 'es' ? 'Imagen del campo' : 'Immagine campo'}
                  </p>
                </div>
              )}

              <div className="flex items-center gap-4 pt-3 border-t">
                <button className="flex items-center gap-1 text-gray-600 hover:text-red-600">
                  <Heart className="w-4 h-4" />
                  <span className="text-sm">{post.likes}</span>
                </button>
                <button className="flex items-center gap-1 text-gray-600 hover:text-blue-600">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">{post.comments}</span>
                </button>
                <button className="flex items-center gap-1 text-gray-600 hover:text-blue-600 ml-auto">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))}
        </TabsContent>

        {/* Tab Avvisi */}
        <TabsContent value="avvisi" className="space-y-3 mt-4">
          {notifications.map((notification) => (
            <Card key={notification.id} className={`p-4 ${!notification.read ? 'bg-blue-50 border-blue-200' : ''}`}>
              <div className="flex gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getNotificationIcon(notification.type)}`}>
                  <Bell className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <p className="font-medium">{notification.title}</p>
                    {!notification.read && (
                      <Badge className="bg-blue-600 text-white text-xs">{t.new}</Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{notification.message}</p>
                  <p className="text-xs text-gray-500">{notification.time}</p>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}