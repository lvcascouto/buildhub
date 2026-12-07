<div align="center">

# <picture><source media="(prefers-color-scheme: dark)" srcset="assets/svg/logotipo-buildhub-light.svg" /><source media="(prefers-color-scheme: light)" srcset="assets/svg/logotipo-buildhub.svg" /><img src="assets/svg/logotipo-buildhub.svg" width="220" height="100" alt="Logo Buildhub" /></picture>

**Landing Page de produto SaaS fictício**

*Projeto de estudo e prática com arquitetura AXIS*

[![Status](https://img.shields.io/badge/status-concluído-e8e4de?style=flat-square&labelColor=10b981&color=1c1b2e)](https://lvcascouto.github.io/buildhub/)&nbsp;
[![Desenvolvido com AXIS](https://img.shields.io/badge/desenvolvido%20com-AXIS-e8e4de?style=flat-square&labelColor=3437e6&color=1c1b2e)](https://github.com/lvcascouto/axis)&nbsp;
[![Finalidade](https://img.shields.io/badge/finalidade-estudo-e8e4de?style=flat-square&labelColor=orange&color=1c1b2e)]()&nbsp;
[![Licença](https://img.shields.io/badge/licença-MIT-e8e4de?style=flat-square&labelColor=ef4444&color=1c1b2e)](./LICENSE)

</div>

<p align="center">
  <a href="#projeto">Projeto</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#o-que-pratiquei">O que pratiquei</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#tecnologias">Tecnologias</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#estrutura">Estrutura</a>
</p>

<br>

## PROJETO

O **BuildHub** é uma Landing Page de um produto SaaS fictício voltado para aprendizado de programação.

A interface foi utilizada como ponto de partida a partir de um conceito visual gerado por IA. A partir dessa referência, toda a implementação foi desenvolvida do zero, utilizando a minha própria arquitetura Sass [AXIS](https://github.com/lvcascouto/axis) e explorando uma estrutura mais completa de componentes, layouts e interações.

O projeto também serviu para aprofundar a aplicação de **JavaScript vanilla, sistemas de grid e Flexbox, acessibilidade, SEO e otimização de arquivos para produção**.

🌐 [Acesse o projeto](https://lvcascouto.github.io/buildhub/)

## O QUE PRATIQUEI

- **Arquitetura AXIS** — aplicação das cinco camadas da arquitetura em uma interface com maior quantidade de seções e componentes
- **Design system** — utilização de tokens semânticos para cores, tipografia, espaçamento e outros elementos visuais
- **Sistema de grid responsivo** — criação de estruturas adaptativas com diferentes configurações de colunas para cada breakpoint
- **Menu mobile CSS-only** — implementação da navegação mobile utilizando `<input type="checkbox">`, sem dependência de JavaScript
- **Animação de contadores** — utilização de `IntersectionObserver` com JavaScript vanilla para iniciar os contadores quando a seção entra na viewport
- **Acessibilidade** — aplicação de estrutura semântica, atributos ARIA, `sr-only`, `aria-label`, `aria-hidden` e estados de foco com `:focus-visible`
- **SEO e compartilhamento social** — configuração de canonical URL, keywords, Open Graph e Twitter Card
- **Otimização de produção** — utilização de arquivos CSS e JavaScript minificados na produção

## TECNOLOGIAS

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura semântica e acessível, com metadados de SEO e Open Graph |
| Sass/SCSS | Arquitetura modular AXIS e organização dos estilos |
| CSS3 | Layouts responsivos, Grid, Flexbox e interações visuais |
| JavaScript ES6+ | Interações, menu mobile e animação dos contadores |
| Live Sass Compiler | Compilação dos arquivos Sass/SCSS |
| Git/GitHub | Versionamento e publicação do projeto |

## ESTRUTURA

```
buildhub/
├── assets/
│   ├── favicon/             → favicons SVG e PNG
│   ├── fonts                → fontes do projeto
│   └── svg/                 → logotipos e ícones
├── dist/
│   ├── main.min.css         → CSS minificado (produção)
│   └── script.min.js        → JS minificado (produção)
├── src/
│   ├── css/
│   │   └── main.css         → CSS compilado (desenvolvimento)
│   ├── js/
│   │   └── script.js        → JavaScript do projeto (desenvolvimento)
│   └── sass/
│       ├── abstracts/       → Tokens, funções e mixins (AXIS)
│       ├── base/            → Reset, tipografia, global e utilitários (AXIS)
│       ├── layout/          → Container, flexbox e grid (AXIS)
│       ├── components/      → Componentes reutilizáveis (AXIS)
│       ├── sections/        → Estilos específicos de cada seção
│       └── main.scss        → Ponto de entrada da arquitetura
└── index.html               → Página principal
```

## LICENÇA

Este projeto está licenciado sob a licença MIT — veja o arquivo [LICENSE](./LICENSE) para mais detalhes.

## AUTOR 
Desenvolvido por [Lucas Couto](https://linkedin.com/in/lucascouto-dev).  
Veja meu trabalho em [Lucas Code](https://lvcascouto.com.br).
