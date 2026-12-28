# Meu Diário Bíblico

Leitor da Bíblia em português com diário pessoal. É um PWA: pode ser instalado no celular ou no computador e funciona sem internet.

## Telas

| Início | Leitura | Versículo em foco | Versões |
|:---:|:---:|:---:|:---:|
| <img src="docs/inicio.png" width="200" alt="Tela inicial com o versículo do dia"> | <img src="docs/leitura.png" width="200" alt="Leitura de João 3"> | <img src="docs/versiculo.png" width="200" alt="Versículo selecionado com opções de destaque"> | <img src="docs/versoes.png" width="200" alt="Escolha da versão da Bíblia"> |

| Comparar | Buscar | Planos | Diário |
|:---:|:---:|:---:|:---:|
| <img src="docs/comparar.png" width="200" alt="Comparação entre versões"> | <img src="docs/busca.png" width="200" alt="Busca por palavra"> | <img src="docs/planos.png" width="200" alt="Planos de leitura"> | <img src="docs/diario.png" width="200" alt="Anotação no diário"> |

## Recursos

- Quatro versões em português, com comparação lado a lado
- Notas de rodapé e explicação de palavras difíceis
- Destaques em cinco cores, versículos salvos, copiar e compartilhar
- Busca por palavra ou referência
- Quatro planos de leitura
- Diário com perguntas, anotações, respostas e práticas
- Tema escuro por padrão, com opção de claro ou sépia, e ajuste do tamanho da letra
- Leitura em voz alta, com a voz instalada no aparelho
- Ilustrações em parte dos capítulos

## Como usar

O app precisa ser servido por `https` (ou `localhost`). Abrir o `index.html` direto do disco não instala o PWA.

### Publicar no GitHub Pages

1. Envie todos os arquivos deste projeto para o repositório, mantendo as pastas.
2. Em **Settings → Pages**, escolha **Deploy from a branch**, a branch `main` e a pasta `/ (root)`.
3. Abra o endereço que o GitHub mostrar e toque em **Instalar o aplicativo**. No iPhone, use o Safari: **Compartilhar → Adicionar à Tela de Início**.

### Rodar no computador

```bash
python3 -m http.server 8000
```

Depois abra `http://localhost:8000`.

## Sem internet

Texto, busca, planos, destaques e diário funcionam desconectados depois da primeira abertura. As ilustrações precisam ser baixadas com internet uma vez.

## Seus dados

O diário fica salvo apenas no navegador do aparelho. Em **Ajuda** é possível baixar e restaurar uma cópia. Não envie essa cópia (`.sqlite`) para o repositório.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O aplicativo, com a Bíblia Livre incluída |
| `versoes/` | As outras versões da Bíblia |
| `sw.js` | Funcionamento sem internet |
| `manifest.webmanifest` e ícones | Instalação do app |
| `docs/` | Prints usados neste README |

## Créditos e licenças

| Conteúdo | Autoria | Licença |
|---|---|---|
| Bíblia Livre | Diego Santos, Mario Sérgio e Marco Teles | CC BY 3.0 BR |
| Biblica® Open Nova Bíblia Viva™ 2007 | © 2007, 2010 Biblica, Inc. O original está disponível gratuitamente em www.biblica.com e open.bible | CC BY-SA 4.0 |
| Bíblia Livre Para Todos | Free Bible Ministry | CC BY-SA 4.0 |
| Tradução para Tradutores | Ellis W. Deibler, Jr. | CC BY-SA 4.0 |
| Ilustrações (baixadas pelo app) | Sweet Publishing; desenhos de Jim Padgett no Wikimedia Commons e série das Epístolas no unfoldingWord | CC BY-SA 3.0 |

Os arquivos das três versões adicionais vieram do repositório [seven1m/open-bibles](https://github.com/seven1m/open-bibles) e foram convertidos para o formato do app. Na Tradução para Tradutores, os códigos técnicos sobre figuras de linguagem, como `[MET]`, foram removidos.

Bibliotecas incluídas no `index.html`: sql.js, Toastify e Font Awesome Free, cada uma sob sua própria licença.

Este repositório ainda não define uma licença para o código do aplicativo.
