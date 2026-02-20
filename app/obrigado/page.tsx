"use client";

import { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

declare global {
    interface Window {
        dataLayer: any[];
    }
    var dataLayer: any[];
}

function RedirectContent() {
    const searchParams = useSearchParams();

    useEffect(() => {
        // 1. Lendo os parâmetros
        let emailParam = searchParams.get("email");
        let nomeParam = searchParams.get("nome");
        let telefoneParam = searchParams.get("telefone");
        let fbclidParam = searchParams.get("fbclid");

        console.log("1. URL capturada. Email:", emailParam, "Telefone:", telefoneParam, "fbclid:", fbclidParam);

        // 2. Limpeza
        if (emailParam && (!emailParam.includes('@') || !emailParam.includes('.'))) {
            emailParam = null;
        } else if (emailParam) {
            emailParam = emailParam.trim().toLowerCase();
        }

        if (telefoneParam) {
            telefoneParam = telefoneParam.trim().replaceAll(/[()\-\s]/g, '');
        }

        // 3. Disparo pro GTM
        if (emailParam || telefoneParam || fbclidParam) {
            console.log("2. Dados válidos! Empurrando para o dataLayer...");

            globalThis.dataLayer = globalThis.dataLayer || [];
            globalThis.dataLayer.push({
                event: "userDataReady",
                user_data: {
                    email_address: emailParam,
                    phone_number: telefoneParam,
                    first_name: nomeParam,
                    external_id: fbclidParam,
                },
            });

            console.log("3. Evento userDataReady enviado com sucesso pro GTM.");
        } else {
            console.log("Atenção: Nenhum email ou telefone válido na URL. Evento cancelado.");
        }

        // 4. Redirecionamento com delay
        const timer = setTimeout(() => {
            console.log("Redirecionando para o WhatsApp...");
            globalThis.location.href = "https://chat.whatsapp.com/BgDSugBmC6e7y45fI9hMk9";
        }, 4000);

        return () => clearTimeout(timer);
    }, [searchParams]);

    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-[#111] p-4 text-white font-sans text-center">
            <div className="flex flex-col items-center gap-6">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <h1 className="text-xl md:text-2xl font-semibold animate-pulse">
                    Redirecionando para o grupo vip em 4 segundos...
                </h1>
            </div>
        </main>
    );
}

export default function ObrigadoPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#111] flex items-center justify-center text-white">Carregando...</div>}>
            <RedirectContent />
        </Suspense>
    );
}
