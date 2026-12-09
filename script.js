"use strict";

document.addEventListener("DOMContentLoaded", () => {
    // =================================================================
    // CONFIGURAÇÃO DO WHATSAPP - ALTERE APENAS O NÚMERO ABAIXO
    // Formato: Código do País (55) + DDD + Número (somente dígitos)
    // =================================================================
   const NUMERO_WHATSAPP = "555195049034";
    
    const MENSAGEM_PADRAO = "Olá! Vim pelo site da POMB Automação e gostaria de saber mais sobre o sistema para o meu negócio.";

    // Seleciona todos os botões de WhatsApp da página
    const botoesWhatsapp = document.querySelectorAll(".js-whatsapp-btn");

    botoesWhatsapp.forEach((botao) => {
        botao.addEventListener("click", (evento) => {
            evento.preventDefault();

            const textoCodificado = encodeURIComponent(MENSAGEM_PADRAO);
           const urlWhatsapp = `https://wa.me/${NUMERO_WHATSAPP}?text=${textoCodificado}`;

            // Abre em nova aba com atributos de segurança
            window.open(urlWhatsapp, "_blank", "noopener,noreferrer");
        });
    });
});