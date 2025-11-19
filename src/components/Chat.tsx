import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { ArrowLeft, Send, Search, Bot } from "lucide-react";

interface ChatProps {
  currentUser: string;
  onBack: () => void;
  onBotClick: () => void;
}

export function Chat({ currentUser, onBack, onBotClick }: ChatProps) {
  const [selectedChat, setSelectedChat] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const conversations = [
    {
      id: 1,
      name: "Marco Bianchi",
      avatar: "MB",
      lastMessage: "Hai visto i risultati del raccolto?",
      time: "10:30",
      unread: 2,
      online: true
    },
    {
      id: 2,
      name: "Laura Verdi",
      avatar: "LV",
      lastMessage: "Grazie per il consiglio sull'irrigazione!",
      time: "Ieri",
      unread: 0,
      online: false
    },
    {
      id: 3,
      name: "Giuseppe Rossi",
      avatar: "GR",
      lastMessage: "Possiamo confrontare i dati?",
      time: "Ieri",
      unread: 1,
      online: true
    },
    {
      id: 4,
      name: "Anna Ferrari",
      avatar: "AF",
      lastMessage: "Ottimo lavoro con i droni!",
      time: "2 giorni fa",
      unread: 0,
      online: false
    },
  ];

  const messages = {
    1: [
      { id: 1, sender: "Marco Bianchi", content: "Ciao! Come va?", time: "09:15", isMine: false },
      { id: 2, sender: "Tu", content: "Tutto bene, grazie! Tu?", time: "09:20", isMine: true },
      { id: 3, sender: "Marco Bianchi", content: "Hai visto i risultati del raccolto?", time: "10:30", isMine: false },
    ],
    2: [
      { id: 1, sender: "Laura Verdi", content: "Grazie per il consiglio sull'irrigazione!", time: "14:30", isMine: false },
      { id: 2, sender: "Tu", content: "Figurati! Fammi sapere come va", time: "14:35", isMine: true },
    ],
    3: [
      { id: 1, sender: "Giuseppe Rossi", content: "Possiamo confrontare i dati?", time: "11:20", isMine: false },
    ],
    4: [
      { id: 1, sender: "Anna Ferrari", content: "Ottimo lavoro con i droni!", time: "16:45", isMine: false },
      { id: 2, sender: "Tu", content: "Grazie mille!", time: "17:00", isMine: true },
    ],
  };

  const handleSend = () => {
    if (message.trim() && selectedChat) {
      // Logica per inviare il messaggio
      setMessage("");
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (selectedChat === null) {
    return (
      <div className="space-y-4 pb-20">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="flex-1">Chat</h2>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cerca conversazioni..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-input-background border-border"
          />
        </div>

        {/* AI Bot */}
        <Card 
          className="p-4 border-2 border-primary bg-gradient-to-r from-primary/5 to-accent/5 cursor-pointer hover:shadow-md transition-shadow"
          onClick={onBotClick}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <p className="font-medium">Assistente AI Agricolo</p>
              <p className="text-sm text-muted-foreground">Sempre disponibile per aiutarti</p>
            </div>
            <Badge className="bg-primary text-primary-foreground">AI</Badge>
          </div>
        </Card>

        {/* Conversations List */}
        <div className="space-y-2">
          {filteredConversations.map((conv) => (
            <Card
              key={conv.id}
              className="p-4 cursor-pointer hover:shadow-md transition-shadow border-2 border-border"
              onClick={() => setSelectedChat(conv.id)}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-accent text-accent-foreground">
                      {conv.avatar}
                    </AvatarFallback>
                  </Avatar>
                  {conv.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary rounded-full border-2 border-card" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium truncate">{conv.name}</p>
                    <span className="text-xs text-muted-foreground">{conv.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                </div>
                {conv.unread > 0 && (
                  <Badge className="bg-primary text-primary-foreground">{conv.unread}</Badge>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const currentConv = conversations.find(c => c.id === selectedChat);
  const currentMessages = messages[selectedChat as keyof typeof messages] || [];

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] pb-20">
      {/* Chat Header */}
      <div className="flex items-center gap-3 pb-4">
        <Button variant="ghost" size="icon" onClick={() => setSelectedChat(null)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <Avatar className="w-10 h-10">
          <AvatarFallback className="bg-accent text-accent-foreground">
            {currentConv?.avatar}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-medium">{currentConv?.name}</p>
          <p className="text-sm text-muted-foreground">
            {currentConv?.online ? "Online" : "Offline"}
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-4">
        {currentMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.isMine ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[75%] rounded-lg p-3 ${
                msg.isMine
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border-2 border-border"
              }`}
            >
              <p className="text-sm">{msg.content}</p>
              <p className={`text-xs mt-1 ${msg.isMine ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <Input
          placeholder="Scrivi un messaggio..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          className="bg-input-background border-border"
        />
        <Button onClick={handleSend} disabled={!message.trim()} className="bg-primary hover:bg-primary/90">
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
