
"use strict";

/* =========================================
   POMB7X AUTOMAÇÃO
   INTEGRAÇÃO COM WHATSAPP
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // CONFIGURAÇÃO DO WHATSAPP
    // Formato: Código do País (55) + DDD + Número
    // Utilize somente dígitos
    // =========================================

    const NUMERO_WHATSAPP = "555195049034";

    // Mensagem automática de atendimento

    const MENSAGEM_PADRAO = "Olá! Vim pelo site da POMB7X Automação e gostaria de saber mais sobre o sistema para o meu negócio.";

    // =========================================
    // SELEÇÃO DOS BOTÕES DE WHATSAPP
    // =========================================

    const botoesWhatsapp = document.querySelectorAll(".js-whatsapp-btn");

    // =========================================
    // EVENTOS DE CLIQUE
    // =========================================

    botoesWhatsapp.forEach((botao) => {

        botao.addEventListener("click", (evento) => {

            evento.preventDefault();

            // Codifica a mensagem para utilização na URL

            const textoCodificado = encodeURIComponent(MENSAGEM_PADRAO);

            // Monta a URL de atendimento

            const urlWhatsapp = `https://wa.me/${NUMERO_WHATSAPP}?text=${textoCodificado}`;

            // Abre o WhatsApp em uma nova aba
            // com atributos de segurança

            window.open(
                urlWhatsapp,
                "_blank",
                "noopener,noreferrer"
            );

        });

    });

});
