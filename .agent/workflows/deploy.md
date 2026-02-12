---
description: Como fazer o deploy para o Netlify
---

Este projeto é um site estático simples (HTML e Imagem). Siga um dos métodos abaixo:

### Método 1: Netlify Drop (O mais fácil)
1. Abra o site [app.netlify.com/drop](https://app.netlify.com/drop).
2. Arraste a pasta `franciscalucas` inteira para dentro da área pontilhada na página.
3. Aguarde o upload. Seu site estará online em segundos!

### Método 2: Netlify CLI (Via Terminal)
Se você tem o Netlify CLI instalado, pode rodar o comando abaixo:

// turbo
1. Execute o deploy:
```bash
npx netlify-cli deploy --dir=. --prod
```

### Método 3: Conexão com GitHub (Deploy Automático)
1. Crie um repositório no GitHub e suba os arquivos (`index.html` e `francisca_lucas.png`).
2. No Netlify, clique em "Add new site" > "Import an existing project".
3. Conecte ao seu GitHub e selecione o repositório.
4. O Netlify fará o deploy automático toda vez que você atualizar o código.
