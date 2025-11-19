import { useState } from "react";
import { Card } from "./ui/card";
import { Mail, Chrome, KeyRound, ArrowLeft, Copy, Check } from "lucide-react";
import { AgroDataLogo } from "./AgroDataLogo";
import { translations, Language } from "../translations";

interface AuthProps {
  onLogin: (username: string, isManager: boolean) => void;
  language: Language;
}

type AuthMode = 'options' | 'email' | 'code' | 'signup' | 'forgot-password';

// Apple Logo SVG Component
const AppleLogo = () => (
  <svg viewBox="0 0 814 1000" className="w-5 h-5 fill-current">
    <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
  </svg>
);

export function Auth({ onLogin, language }: AuthProps) {
  const [authMode, setAuthMode] = useState<AuthMode>('options');
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [username, setUsername] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [resetEmailSent, setResetEmailSent] = useState(false);
  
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

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && username && password && confirmPassword) {
      if (password !== confirmPassword) {
        alert("Passwords don't match!");
        return;
      }
      // Simula la creazione di un nuovo account
      onLogin(email, true);
    }
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailOrUsername) {
      // Simula l'invio della email di reset
      setResetEmailSent(true);
    }
  };

  const copyCode = () => {
    // Fallback method for copying text when Clipboard API is blocked
    const textArea = document.createElement('textarea');
    textArea.value = generatedCode;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      document.execCommand('copy');
      textArea.remove();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      textArea.remove();
    }
  };

  // Forgot Password Screen
  if (authMode === 'forgot-password') {
    if (resetEmailSent) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <Card className="w-full max-w-md p-6">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-10 h-10 text-primary" />
              </div>
              <h2>{t.resetEmailSent}</h2>
              <p className="text-sm text-muted-foreground mt-2">{t.checkEmailInbox}</p>
            </div>

            <button
              onClick={() => {
                setAuthMode('email');
                setResetEmailSent(false);
                setEmailOrUsername("");
              }}
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition-colors text-center"
            >
              {t.backToLogin}
            </button>
          </Card>
        </div>
      );
    }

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
            <div className="w-36 h-36 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl p-4 border-2 border-primary/10">
              <AgroDataLogo />
            </div>
            <h2>{t.resetPassword}</h2>
            <p className="text-sm text-muted-foreground mt-2">{t.resetPasswordHelp}</p>
          </div>

          <form onSubmit={handleForgotPassword} className="space-y-4">
            <div>
              <label className="block mb-2">{t.emailOrUsername}</label>
              <input
                type="text"
                value={emailOrUsername}
                onChange={(e) => setEmailOrUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input-background"
                placeholder="nome@esempio.com"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition-colors text-center"
            >
              {t.sendResetLink}
            </button>
          </form>

          <div className="text-center mt-6">
            <button
              type="button"
              onClick={() => setAuthMode('email')}
              className="text-sm text-primary hover:underline"
            >
              {t.backToLogin}
            </button>
          </div>
        </Card>
      </div>
    );
  }

  // Signup Screen
  if (authMode === 'signup') {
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
            <div className="w-36 h-36 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl p-4 border-2 border-primary/10">
              <AgroDataLogo />
            </div>
            <h1>{t.createAccount}</h1>
            <p className="text-muted-foreground mt-1">{t.subtitle}</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block mb-2">{t.username}</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input-background"
                placeholder="johndoe"
                required
              />
            </div>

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
                minLength={8}
              />
            </div>

            <div>
              <label className="block mb-2">{t.confirmPassword}</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-border bg-input-background"
                placeholder="••••••••"
                required
                minLength={8}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition-colors text-center"
            >
              {t.signup}
            </button>
          </form>

          <div className="text-center mt-6">
            <span className="text-sm text-muted-foreground">{t.alreadyHaveAccount} </span>
            <button
              type="button"
              onClick={() => setAuthMode('email')}
              className="text-sm text-primary hover:underline"
            >
              {t.login}
            </button>
          </div>
        </Card>
      </div>
    );
  }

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
            <div className="w-36 h-36 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl p-4 border-2 border-primary/10">
              <AgroDataLogo />
            </div>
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
              <div className="flex justify-end mt-2">
                <button
                  type="button"
                  onClick={() => setAuthMode('forgot-password')}
                  className="text-sm text-primary hover:underline"
                >
                  {t.forgotPassword}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition-colors text-center"
            >
              {t.login}
            </button>
          </form>

          <div className="text-center mt-6">
            <span className="text-sm text-muted-foreground">{t.noAccount} </span>
            <button
              type="button"
              onClick={() => setAuthMode('signup')}
              className="text-sm text-primary hover:underline"
            >
              {t.signupNow}
            </button>
          </div>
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
            <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
              <KeyRound className="w-10 h-10 text-accent-foreground" />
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
                minLength={6}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              <KeyRound className="w-5 h-5" />
              <span>{t.login}</span>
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
          <div className="w-40 h-40 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl p-5 border-2 border-primary/10">
            <AgroDataLogo />
          </div>
          <h1>{t.welcome}</h1>
          <p className="text-muted-foreground mt-1">{t.subtitle}</p>
        </div>

        <div className="space-y-3">
          {/* Apple Login */}
          <button
            onClick={() => handleSocialLogin('apple')}
            className="w-full flex items-center justify-center gap-3 bg-black text-white py-3 rounded-lg hover:bg-black/90 transition-colors"
          >
            <AppleLogo />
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