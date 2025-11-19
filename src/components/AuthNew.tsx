import { useState } from "react";
import { Card } from "./ui/card";
import { Apple, Mail, Chrome, KeyRound, ArrowLeft, Copy, Check } from "lucide-react";
import logoImage from "figma:asset/d47f99ee4beaed9971895c4f2b91dcd43e43242f.png";
import { translations, Language } from "../translations";

interface AuthNewProps {
  onLogin: (username: string, isManager: boolean) => void;
  language: Language;
}

type AuthMode = 'options' | 'email' | 'code';

export function AuthNew({ onLogin, language }: AuthNewProps) {
  const [authMode, setAuthMode] = useState<AuthMode>('options');
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);
  
  const t = translations[language];
  
  // Codice di esempio generato per i manager
  const generatedCode = "AGR-2024-" + Math.random().toString(36).substring(2, 8).toUpperCase();

  const handleSocialLogin = (provider: string) => {
    // Simula login con provider esterno
    onLogin(`user_${provider}`, true);
  };

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin(email, true);
    }
  };

  const handleCodeLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length >= 6) {
      // Login come dipendente/operatore
      onLogin(`operator_${code}`, false);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (authMode === 'email') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-6">
          <button
            onClick={() => setAuthMode('options')}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">{t.backToOptions}</span>
          </button>

          <div className="text-center mb-6">
            <img src={logoImage} alt="AgroData" className="h-20 mx-auto mb-4" />
            <h1>{t.welcome}</h1>
            <p className="text-muted-foreground mt-1">{t.subtitle}</p>
          </div>

          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div>
              <label className="block mb-2">{t.email}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input-background"
                placeholder="nome@esempio.com"
                required
              />
            </div>

            <div>
              <label className="block mb-2">{t.password}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input-background"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition-colors"
            >
              {t.login}
            </button>
          </form>
        </Card>
      </div>
    );
  }

  if (authMode === 'code') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-6">
          <button
            onClick={() => setAuthMode('options')}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">{t.backToOptions}</span>
          </button>

          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <KeyRound className="w-8 h-8 text-accent-foreground" />
            </div>
            <h2>{t.enterCode}</h2>
            <p className="text-sm text-muted-foreground mt-2">{t.codeHelp}</p>
          </div>

          <form onSubmit={handleCodeLogin} className="space-y-4">
            <div>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input-background text-center tracking-wider"
                placeholder="AGR-2024-XXXXXX"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition-colors"
            >
              {t.login}
            </button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-6">
        <div className="text-center mb-8">
          <img src={logoImage} alt="AgroData" className="h-24 mx-auto mb-4" />
          <h1>{t.welcome}</h1>
          <p className="text-muted-foreground mt-1">{t.subtitle}</p>
        </div>

        <div className="space-y-3">
          {/* Apple Login */}
          <button
            onClick={() => handleSocialLogin('apple')}
            className="w-full flex items-center justify-center gap-3 bg-black text-white py-3 rounded-lg hover:bg-black/90 transition-colors"
          >
            <Apple className="w-5 h-5" />
            <span>{t.loginWithApple}</span>
          </button>

          {/* Google Login */}
          <button
            onClick={() => handleSocialLogin('google')}
            className="w-full flex items-center justify-center gap-3 bg-white text-gray-900 py-3 rounded-lg border-2 border-gray-300 hover:bg-gray-50 transition-colors"
          >
            <Chrome className="w-5 h-5" />
            <span>{t.loginWithGoogle}</span>
          </button>

          {/* Email Login */}
          <button
            onClick={() => setAuthMode('email')}
            className="w-full flex items-center justify-center gap-3 bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Mail className="w-5 h-5" />
            <span>{t.loginWithEmail}</span>
          </button>

          {/* Divider */}
          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-card px-4 text-sm text-muted-foreground">
                {t.orUseCode}
              </span>
            </div>
          </div>

          {/* Code Login */}
          <button
            onClick={() => setAuthMode('code')}
            className="w-full flex items-center justify-center gap-3 bg-accent text-accent-foreground py-3 rounded-lg hover:bg-accent/90 transition-colors border-2 border-border"
          >
            <KeyRound className="w-5 h-5" />
            <span>{t.enterCode}</span>
          </button>
        </div>

        {/* Code Generation for Managers - shown after first login */}
        <div className="mt-8 p-4 bg-muted rounded-lg">
          <h3 className="text-sm mb-3">{t.generateCode}</h3>
          <p className="text-xs text-muted-foreground mb-3">{t.shareCode}</p>
          <div className="flex gap-2">
            <input
              type="text"
              value={generatedCode}
              readOnly
              className="flex-1 px-3 py-2 rounded bg-background border border-border text-sm"
            />
            <button
              onClick={copyCode}
              className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
