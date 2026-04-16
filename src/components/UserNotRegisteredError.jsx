import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function UserNotRegisteredError() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="text-center max-w-md">
        <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-foreground mb-2">Usuário não registrado</h1>
        <p className="text-muted-foreground">Por favor, entre em contato com o suporte para ativar sua conta.</p>
      </div>
    </div>
  );
}
