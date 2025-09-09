// Chatbot simples para WhatsApp usando Twilio
// Autor: Leandro Mateus

const express = require("express");
const bodyParser = require("body-parser");
const MessagingResponse = require("twilio").twiml.MessagingResponse;

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

// Menu inicial
const menu = `
🐾 Olá! Bem-vindo ao Chatbot da ONG de Animais
Escolha uma opção:
1 - Adoção de animais
2 - Como doar
3 - Ser voluntário
4 - Falar com um atendente
`;

// Função que decide a resposta do bot
function getResponse(message) {
  switch (message) {
    case "1":
      return "🐶 Para adoção, visite nosso site: https://exemplo-ong.org/adocao";
    case "2":
      return "💳 Para doar, acesse: https://exemplo-ong.org/doacoes";
    case "3":
      return "🙋 Para ser voluntário, preencha o formulário: https://exemplo-ong.org/voluntarios";
    case "4":
      return "📞 Um atendente entrará em contato em breve. Obrigado!";
    default:
      return menu;
  }
}

// Rota que recebe mensagens do WhatsApp
app.post("/whatsapp", (req, res) => {
  const twiml = new MessagingResponse();
  const message = req.body.Body.trim();

  // Decide resposta
  const responseMessage = getResponse(message);

  twiml.message(responseMessage);

  res.writeHead(200, { "Content-Type": "text/xml" });
  res.end(twiml.toString());
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Chatbot rodando na porta ${PORT}`));