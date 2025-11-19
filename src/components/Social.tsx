import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Textarea } from "./ui/textarea";
import { MessageCircle, Heart, Share2, Send, Users, TrendingUp, Image as ImageIcon } from "lucide-react";

interface SocialProps {
  currentUser: string;
  onChatClick: () => void;
}

export function Social({ currentUser, onChatClick }: SocialProps) {
  const [newPost, setNewPost] = useState("");

  const posts = [
    {
      id: 1,
      author: "Marco Bianchi",
      avatar: "MB",
      time: "2 ore fa",
      content: "Raccolto eccezionale quest'anno! I droni hanno fatto un lavoro incredibile nel monitoraggio. Resa aumentata del 18% 🌾",
      likes: 42,
      comments: 8,
      shares: 3,
      image: true,
      liked: false
    },
    {
      id: 2,
      author: "Laura Verdi",
      avatar: "LV",
      time: "5 ore fa",
      content: "Qualcuno ha esperienza con l'irrigazione intelligente nel periodo estivo? Sto considerando di implementarla nei miei campi.",
      likes: 28,
      comments: 15,
      shares: 2,
      image: false,
      liked: true
    },
    {
      id: 3,
      author: "Giuseppe Rossi",
      avatar: "GR",
      time: "1 giorno fa",
      content: "Nuova analisi multispettrale completata. Le zone del Campo Nord mostrano ottima salute! 💚",
      likes: 56,
      comments: 12,
      shares: 7,
      image: true,
      liked: false
    },
    {
      id: 4,
      author: "Anna Ferrari",
      avatar: "AF",
      time: "1 giorno fa",
      content: "Condivido il mio report settimanale. Chi è interessato a confrontare i dati di crescita del mais?",
      likes: 34,
      comments: 9,
      shares: 5,
      image: false,
      liked: true
    },
  ];

  const trendingTopics = [
    { tag: "#IrrigazioneIntelligente", posts: 142 },
    { tag: "#DroniAgricoli", posts: 289 },
    { tag: "#Raccolto2025", posts: 456 },
    { tag: "#AgricolturaDigitale", posts: 198 },
  ];

  const suggestedUsers = [
    { name: "Paolo Neri", role: "Agronomo", followers: "2.4k" },
    { name: "Chiara Blu", role: "Consulente Agricolo", followers: "1.8k" },
    { name: "Luca Giallo", role: "Proprietario Terriero", followers: "3.1k" },
  ];

  const handlePost = () => {
    if (newPost.trim()) {
      // Logica per pubblicare il post
      setNewPost("");
    }
  };

  return (
    <div className="pb-20">
      <Tabs defaultValue="feed" className="w-full">
        <TabsList className="w-full grid grid-cols-3 mb-4">
          <TabsTrigger value="feed">Feed</TabsTrigger>
          <TabsTrigger value="trending">Tendenze</TabsTrigger>
          <TabsTrigger value="network">Rete</TabsTrigger>
        </TabsList>

        {/* Feed Tab */}
        <TabsContent value="feed" className="space-y-4">
          {/* Create Post */}
          <Card className="p-4 border-2 border-border">
            <div className="flex gap-3 mb-3">
              <Avatar className="w-10 h-10">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {currentUser.split(' ').map(n => n[0]).join('').toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <Textarea
                placeholder="Condividi le tue esperienze agricole..."
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                className="min-h-[80px] bg-input-background border-border resize-none"
              />
            </div>
            <div className="flex items-center justify-between">
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <ImageIcon className="w-4 h-4 mr-2" />
                Foto
              </Button>
              <Button 
                onClick={handlePost}
                disabled={!newPost.trim()}
                className="bg-primary hover:bg-primary/90"
              >
                <Send className="w-4 h-4 mr-2" />
                Pubblica
              </Button>
            </div>
          </Card>

          {/* Posts */}
          {posts.map((post) => (
            <Card key={post.id} className="p-4 border-2 border-border">
              <div className="flex items-center gap-3 mb-3">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-accent text-accent-foreground">
                    {post.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium">{post.author}</p>
                  <p className="text-sm text-muted-foreground">{post.time}</p>
                </div>
              </div>

              <p className="mb-3">{post.content}</p>

              {post.image && (
                <div className="w-full h-48 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg mb-3 flex items-center justify-center border border-border">
                  <p className="text-muted-foreground text-sm">Immagine campo</p>
                </div>
              )}

              <div className="flex items-center gap-6 pt-3 border-t border-border">
                <button className={`flex items-center gap-1 ${post.liked ? 'text-destructive' : 'text-muted-foreground'} hover:text-destructive transition-colors`}>
                  <Heart className={`w-4 h-4 ${post.liked ? 'fill-current' : ''}`} />
                  <span className="text-sm">{post.likes}</span>
                </button>
                <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">{post.comments}</span>
                </button>
                <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span className="text-sm">{post.shares}</span>
                </button>
              </div>
            </Card>
          ))}
        </TabsContent>

        {/* Trending Tab */}
        <TabsContent value="trending" className="space-y-4">
          <Card className="p-4 border-2 border-border">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h3>Argomenti di Tendenza</h3>
            </div>
            <div className="space-y-3">
              {trendingTopics.map((topic, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-background rounded-lg hover:bg-muted transition-colors cursor-pointer">
                  <div>
                    <p className="font-medium text-primary">{topic.tag}</p>
                    <p className="text-sm text-muted-foreground">{topic.posts} post</p>
                  </div>
                  <TrendingUp className="w-4 h-4 text-accent" />
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-border">
            <h3 className="mb-2">Post della Settimana</h3>
            <p className="text-sm text-muted-foreground mb-3">
              "Come aumentare la resa del 25% con l'agricoltura di precisione"
            </p>
            <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              Leggi Ora
            </Button>
          </Card>
        </TabsContent>

        {/* Network Tab */}
        <TabsContent value="network" className="space-y-4">
          <Card className="p-4 border-2 border-border">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-primary" />
              <h3>Suggerimenti</h3>
            </div>
            <div className="space-y-3">
              {suggestedUsers.map((user, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-background rounded-lg">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-accent text-accent-foreground">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{user.followers}</p>
                    <p className="text-xs text-muted-foreground">followers</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Button className="w-full bg-primary hover:bg-primary/90" onClick={onChatClick}>
            <MessageCircle className="w-4 h-4 mr-2" />
            Apri Chat
          </Button>
        </TabsContent>
      </Tabs>
    </div>
  );
}
