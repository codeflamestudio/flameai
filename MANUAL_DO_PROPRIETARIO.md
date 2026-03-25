# 🤖 Manual do Proprietário: Flame AI Chatbot

Parabéns pela aquisição do **Flame AI**, o motor de conversão inteligente da **CodeFlame Intelligence**. Este documento servirá como guia completo para você implementar, configurar e customizar seu novo chatbot de elite.

---

## 📂 1. O que está incluído?

Para a implementação, você precisará dos seguintes arquivos do projeto original:

1.  `src/components/Chatbot.tsx` (O componente principal)
2.  `public/robot.png` (Ícone do robô/avatar)
3.  `package.json` (Para conferir as dependências)

---

## 🚀 2. Instalação e Dependências

O Flame AI foi construído utilizando tecnologias modernas de alta performance. Antes de importar o componente, certifique-se de que seu projeto possui as seguintes dependências instaladas:

```bash
# Instale as bibliotecas necessárias via terminal
npm install lucide-react motion
```

*   **lucide-react**: Biblioteca de ícones premium.
*   **motion**: Motor de animações ultra-fluído (anteriormente framer-motion).

---

## 🛠️ 3. Como Implementar no seu Site

Siga os passos abaixo para ativar o motor de vendas no seu projeto React:

1.  **Copie o Arquivo**: Coloque o arquivo `Chatbot.tsx` na sua pasta de componentes (ex: `src/components/`).
2.  **Importe o Componente**: No seu arquivo principal (geralmente `App.tsx`), importe o Chatbot e gerencie seu estado de abertura.

### Exemplo de Código (`App.tsx`):

```tsx
import React, { useState } from 'react';
import Chatbot from './components/Chatbot';

export default function App() {
  // Estado para controlar se o chat está aberto ou fechado
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Conteúdo do seu site aqui... */}

      {/* Implementação do Chatbot */}
      <Chatbot 
        isOpen={isChatOpen} 
        setIsOpen={setIsChatOpen} 
        initialMessage="Olá! Como posso ajudar a escalar seu negócio hoje?"
      />
    </div>
  );
}
```

---

## 🎨 4. Customização (Sem Programação)

Você não precisa ser um desenvolvedor sênior para deixar o Flame AI com a cara da sua marca. Tudo o que você precisa mudar está no topo do arquivo `Chatbot.tsx`, dentro do objeto `BOT_CONFIG`.

### Configurações Gerais (`BOT_CONFIG`):

| Propriedade | Descrição |
| :--- | :--- |
| `name` | Nome do Bot que aparece no cabeçalho. |
| `whatsappNumber` | Seu número com DDD (ex: 5585999999999). |
| `whatsappMessage` | Mensagem padrão que o cliente enviará ao clicar no botão. |
| `colors.azure` | Cor principal do cabeçalho e botão flutuante. |
| `colors.orange` | Cor de destaque para mensagens e botões de ação. |
| `logoUrl` | Caminho para a logo da sua empresa no cabeçalho. |

---

## 🧠 5. Editando o "Cérebro" do Bot (`FAQ_DATA`)

O Flame AI utiliza um sistema de respostas rápidas baseado em categorias. Para alterar o que o bot responde ou as opções que ele oferece, edite o array `FAQ_DATA`.

*   **`question`**: O gatilho (o que o usuário clica ou digita).
*   **`answer`**: A resposta persuasiva do bot.
*   **`options`**: Botões de resposta rápida que aparecem após a mensagem.
*   **`showWhatsapp`**: Define se o botão de "Falar com Especialista" deve aparecer após essa resposta.
*   **`isMain`**: Se `true`, a opção aparecerá no menu de acesso rápido na parte inferior do chat.

---

## 🛡️ 6. Segurança e Performance

O Flame AI já vem com proteções nativas:
*   **Rate Limiting**: Impede que usuários enviem mensagens em massa (spam).
*   **Sanitização**: Limpa o texto do usuário para evitar erros de código.
*   **Anti-Cópia**: O componente possui proteção contra clique direito para dificultar a cópia da sua copy exclusiva.

---

## 📞 Suporte

Se você encontrar qualquer dificuldade na implementação ou quiser solicitar uma customização avançada, entre em contato com o desenvolvedor original através do WhatsApp configurado no bot.

**CodeFlame Intelligence**  
*Transformando cliques em clientes com IA de Elite.*
