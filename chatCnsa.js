function toggleChat(){
    const chat = document.getElementById("janelaChat");
    chat.style.display = chat.style.display === "flex" ? "none" : "flex";
}
function enviar(){
    const input = document.getElementById("entrada");
    const mensagens = document.getElementById("mensagens");
    const texto = input.value.trim();
    if(!texto) return;
    mensagens.innerHTML += "<div><b>Você:</b> " + texto + "</div>";
    const resposta = responder(texto);
    mensagens.innerHTML += "<div><b>Bot:</b> " + resposta + "</div>";
    mensagens.scrollTop = mensagens.scrollHeight;
    input.value = "";

}
 function responder(msg){
     
    /*msg = msg.toLowerCase();
    if(msg.includes("Olá bom dia!") || msg.includes("Olá bom dia!"))
        return "Olá bom dia! Como posso ajudar?";
    if(msg.includes("Oi como está?"))
        return "Estou bem obrigada! Como posso ajudar?";
    if(msg.includes("Quais são os cursos oferecido pela escola?"))
        return "A CNSA oferece os cursos em áreas como Informática, Contabilidade e Gestão Empresarial. Qual é o curso que lhe interessou por favor?";
    if(msg.includes("Onde está localizado a escola?"))
        return "O nosso Colégio está localizado em Luanda bairro Calemba 2 farmácia.";
    if(msg.includes("Como faço pra me matricular em um curso?"))
        return "Você posso se matricular de duas maneiras, Online através do nosso site ou pessoalmente na secretaria. Qual curso deseja se matricular?";
     if(msg.includes("Preciso de ajuda"))
        return "Claro! Qual é o problema que estás a enfrentar? ";
     if(msg.includes("Obrigado pela ajuda"))
        return "De nada! Foi um prazer ajudar você. Se precisar de mais alguma coisa é só me perguntar";
    if(msg.includes("Tchau"))
        return "Tchau! Tenha um ótimo dia";
    
    return "NÃO ENTENDI";
     */
     
     
     msg = msg.toLowerCase();
    if(msg.includes("ola bom dia!") || msg.includes("ola bom dia!"))
        return "Ola";
    if(msg.includes("nome"))
        return "Sou um assistente virtual.";
    if(msg.includes("ok"))
        return "Como queriras.";
    if(msg.includes("reservas"))
        return "Reserva feita.";
    if(msg.includes("ajuda"))
        return "Posso responder perguntas simples.";
    return "NÃO ENTENDI";
}

