# Diário da Palavra

**Leia. Reflita. Viva a Palavra.**

Um leitor da Bíblia em português com diário pessoal. Instale como aplicativo no celular ou computador e continue sua leitura mesmo sem internet.

<p align="center"><img src="assets/logo-diario-biblico.svg" width="150" alt="Logo Diário da Palavra"></p>

<p align="center"><a href="apresentacao.html"><strong>Conheça o aplicativo em uma apresentação visual →</strong></a></p>

## Telas do aplicativo

Capturas reais das principais áreas:

| Início | Leitura | Versículo em foco | Versões |
|:---:|:---:|:---:|:---:|
| <img src="docs/inicio.png" width="180" alt="Tela inicial"> | <img src="docs/leitura.png" width="180" alt="Leitura bíblica"> | <img src="docs/versiculo.png" width="180" alt="Versículo em foco"> | <img src="docs/versoes.png" width="180" alt="Versões bíblicas"> |

| Comparar traduções | Buscar passagens | Planos de leitura | Diário pessoal |
|:---:|:---:|:---:|:---:|
| <img src="docs/comparar.png" width="180" alt="Comparação de traduções"> | <img src="docs/busca.png" width="180" alt="Busca bíblica"> | <img src="docs/planos.png" width="180" alt="Planos de leitura"> | <img src="docs/diario.png" width="180" alt="Diário pessoal"> |

## O que você pode fazer

- **Ler:** quatro versões da Bíblia em português.
- **Compreender:** comparar traduções lado a lado, consultar notas de rodapé e explicações de palavras difíceis.
- **Marcar:** destacar versículos em cinco cores, salvar, copiar e compartilhar.
- **Pesquisar:** buscar por palavra ou referência bíblica.
- **Criar constância:** acompanhar quatro planos de leitura.
- **Refletir:** escrever perguntas, anotações, respostas e práticas no diário pessoal.
- **Ouvir:** leitura em voz alta usando a voz instalada no aparelho.
- **Personalizar:** tema escuro, claro ou sépia e ajuste do tamanho da letra.
- **Continuar offline:** texto, busca, planos, destaques e diário funcionam sem internet após a primeira abertura.

## Identidade visual

A nova marca combina um **livro aberto**, luz e um caminho em forma de cruz: a leitura como ponto de partida para uma caminhada de fé. O símbolo está em `assets/logo-diario-biblico.svg`.

## Como usar

O app precisa ser servido por `https` (ou `localhost`). Abrir o `index.html` diretamente do disco não instala o PWA.

### Publicar no GitHub Pages

1. Envie todos os arquivos mantendo as pastas.
2. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`.
3. Abra o endereço publicado e use **Instalar o aplicativo**. No iPhone, use Safari → Compartilhar → Adicionar à Tela de Início.

### Rodar no computador

```bash
python3 -m http.server 8000
```

Depois abra `http://localhost:8000`.

## Seus dados

O diário fica salvo apenas no navegador do aparelho. Em **Ajuda** é possível baixar e restaurar uma cópia. Não envie essa cópia (`.sqlite`) para o repositório.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Aplicativo e Bíblia Livre |
| `versoes/` | Outras versões da Bíblia |
| `sw.js` | Funcionamento sem internet |
| `manifest.webmanifest` e ícones | Instalação do app |
| `assets/logo-diario-biblico.svg` | Nova identidade visual |
| `docs/` | Capturas reais das telas |

## Créditos e licenças

| Conteúdo | Autoria | Licença |
|---|---|---|
| Bíblia Livre | Diego Santos, Mario Sérgio e Marco Teles | CC BY 3.0 BR |
| Biblica® Open Nova Bíblia Viva™ 2007 | © 2007, 2010 Biblica, Inc. | CC BY-SA 4.0 |
| Bíblia Livre Para Todos | Free Bible Ministry | CC BY-SA 4.0 |
| Tradução para Tradutores | Ellis W. Deibler, Jr. | CC BY-SA 4.0 |
| Ilustrações | Sweet Publishing; Jim Padgett (Wikimedia Commons); unfoldingWord | CC BY-SA 3.0 |

As três versões adicionais vieram de [seven1m/open-bibles](https://github.com/seven1m/open-bibles) e foram convertidas para o formato do app.

Bibliotecas incluídas no `index.html`: sql.js, Toastify e Font Awesome Free, cada uma sob sua própria licença.

Este repositório ainda não define uma licença para o código do aplicativo.