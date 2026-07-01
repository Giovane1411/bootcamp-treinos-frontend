"use client";

import { useState } from "react";

import { authClient } from "@/app/_lib/auth-client";
import { Button } from "@/components/ui/button";

import { GoogleIcon } from "./google-icon";

export const GoogleSignInButton = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSignIn = async () => {
    setIsLoading(true);
    setErrorMessage(null);

    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: `${process.env.NEXT_PUBLIC_BASE_URL}/`,
    });

    if (error) {
      setErrorMessage(
        "Não foi possível fazer login com o Google. Tente novamente.",
      );
      setIsLoading(false);
    }
  };

  return (
    <div className="flex w-full flex-col items-center gap-2">
      <Button
        type="button"
        size="lg"
        className="h-12 w-full rounded-full bg-background text-foreground hover:bg-background/90"
        onClick={handleSignIn}
        disabled={isLoading}
      >
        <GoogleIcon className="size-5" />
        Fazer login com Google
      </Button>
      {errorMessage && (
        <p className="text-sm text-destructive">{errorMessage}</p>
      )}
    </div>
  );
};
