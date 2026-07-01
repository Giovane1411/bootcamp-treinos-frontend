"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { authClient } from "@/app/_lib/auth-client";

import { GoogleSignInButton } from "./_components/google-sign-in-button";

export default function AuthPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && session) {
      router.replace("/");
    }
  }, [isPending, session, router]);

  if (isPending || session) {
    return null;
  }

  return (
    <div className="flex min-h-dvh flex-col bg-foreground">
      <div className="relative flex-1">
        <Image
          src="https://picsum.photos/seed/fitai-login/800/1000"
          alt="Atleta treinando"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <h1 className="absolute inset-x-0 top-10 text-center font-anton text-3xl text-background">
          FIT.AI
        </h1>
      </div>

      <div className="relative z-10 -mt-10 rounded-t-[40px] bg-primary px-6 pt-10 pb-8">
        <h2 className="text-center text-2xl font-bold text-primary-foreground">
          O app que vai transformar a forma como você treina.
        </h2>

        <div className="mt-6">
          <GoogleSignInButton />
        </div>

        <p className="mt-6 text-center text-xs text-primary-foreground/70">
          ©2026 Copyright FIT.AI. Todos os direitos reservados
        </p>
      </div>
    </div>
  );
}
