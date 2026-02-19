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
        // 1. Ler os parâmetros da URL
        let emailParam = searchParams.get("email");
        let nomeParam = searchParams.get("nome");
        let telefoneParam = searchParams.get("telefone");

        // 2. TRATAMENTO DE DADOS (Obrigatório para o Meta)
        if (emailParam && (!emailParam.includes('@') || !emailParam.includes('.'))) {
            emailParam = null; // Descarta se não for um e-mail válido real
        } else if (emailParam) {
            emailParam = emailParam.trim().toLowerCase(); // Remove espaços e força minúsculo
        }

        if (telefoneParam) {
            telefoneParam = telefoneParam.trim().replaceAll(/[()\-\s]/g, ''); // Deixa só os números
        }

        // 3. Dispara se tiver pelo menos o email ou telefone válidos
        if (emailParam || telefoneParam) {
            globalThis.dataLayer = globalThis.dataLayer || [];

            // Empurrar para o DataLayer com estrutura para o Meta
            globalThis.dataLayer.push({
                event: "userDataReady", // Evento gatilho
                user_data: {
                    email_address: emailParam,
                    phone_number: telefoneParam,
                    first_name: nomeParam,
                },
            });

            // ATENÇÃO: O bloco history.replaceState foi REMOVIDO propositalmente!
            // Deixe a URL "suja" durante os 3 segundos para que o script do Facebook
            // tenha tempo de ler o parâmetro &fbclid da barra de endereço.
        }

        // 4. Redirect after 3 seconds
        const timer = setTimeout(() => {
            // REPLACE THIS URL WITH YOUR ACTUAL WHATSAPP GROUP LINK
            globalThis.location.href = "https://chat.whatsapp.com/BgDSugBmC6e7y45fI9hMk9";
        }, 3000);

        return () => clearTimeout(timer);
    }, [searchParams]);

    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-[#111] p-4 text-white font-sans text-center">
            <div className="flex flex-col items-center gap-6">
                {/* Loading Spinner */}
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

                <h1 className="text-xl md:text-2xl font-semibold animate-pulse">
                    Redirecionando para o grupo vip em 3 segundos...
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
