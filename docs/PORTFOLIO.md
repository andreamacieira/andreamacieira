# Preparação do portefólio

Site estático em HTML, CSS e JavaScript, sem dependências de produção ou compilação. O README e os recursos de origem foram preservados. As composições tipográficas do site são decoração e navegação, não peças de portefólio.

## Imagens necessárias

Enviar apenas peças originais com autorização de divulgação. Não incluir dados pessoais ou materiais confidenciais. Não usar imagens geradas por IA como trabalhos originais.

| Projeto | Pasta | Materiais a selecionar, caso existam |
| --- | --- | --- |
| Santa Pipoca | `assets/projects/santa-pipoca/` | Identidade final, versões do logótipo, paleta/tipografia, aplicações reais de branding |
| Grande Colégio | `assets/projects/grande-colegio/` | Peças de comunicação institucional autorizadas, cartazes, publicações ou outros suportes efetivamente realizados |
| Sr. Miaff | `assets/projects/sr-miaff/` | Ilustrações finais, capa e páginas editoriais efetivamente realizadas |

Recomendação: 3–6 imagens por projeto, WebP ou JPEG em sRGB, lado maior entre 1600 e 2400 px, idealmente abaixo de 500 KB. PNG para transparência. Remover metadados pessoais. Usar nomes minúsculos sem espaços/acentos. Para cada peça, fornecer título, descrição alternativa, legenda, papel de Andrea, contexto/data e créditos de colaboração, quando aplicável. Esses dados ainda não foram inventados nem publicados.

## Adicionar imagens

Copiar os ficheiros para a pasta do projeto e preencher o respetivo array em `assets/js/projects.js`:

```js
'santa-pipoca': [
  {
    src: 'assets/projects/santa-pipoca/identidade.webp',
    alt: 'Descrição objetiva da imagem original',
    caption: 'Título da peça — contexto e créditos confirmados',
    width: 1800,
    height: 1200
  }
],
```

As dimensões devem coincidir com o ficheiro real. Não adicionar este exemplo enquanto o ficheiro não existir. O site mantém o estado vazio para projetos sem imagens. A ampliação inclui teclado, Escape, anterior/seguinte e devolução de foco. Sem JavaScript, a navegação e os estados informativos permanecem visíveis.

## Pré-visualização local

Na raiz do repositório:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Abrir http://127.0.0.1:4173. Parar com Ctrl+C.

## GitHub Pages — executar apenas após aprovação

Nenhuma publicação ou alteração de configuração remota foi efetuada. Não foi criado workflow que publique automaticamente.

1. Rever as peças, legendas, acessibilidade e autorizações; aprovar a publicação.
2. Enviar a branch `portfolio-site` para o repositório, após autorização.
3. Em Settings → Pages, selecionar publicação a partir de uma branch, `portfolio-site`, pasta `/ (root)`, e guardar. Não é necessário merge na `main`.
4. Confirmar no GitHub o endereço atribuído e testar todos os caminhos. Os recursos usam caminhos relativos para suportar subpastas.
5. Só depois de confirmar o URL público, adicionar canonical, `og:url`, uma imagem social original autorizada e sitemap com o endereço correto.

Antes de publicar, testar a navegação móvel, zoom a 200%, teclado, contraste, redução de movimento e cada imagem real. O contacto reutiliza apenas o perfil profissional já existente no HTML original; não foram adicionados telefone, email ou morada.
