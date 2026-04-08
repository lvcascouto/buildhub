<div align="center">

<img src="assets/favicon/favicon-32x32.svg" width="90" height="90" alt="Logo BuildHub"/>

# buildhub

**Landing Page de produto SaaS fictício — desenvolvida com AXIS**

*Prática de arquitetura Sass com design system, sistema de grid e flexbox, JavaScript vanilla e práticas de acessibilidade*

[![Status](https://img.shields.io/badge/status-concluído-e8e4de?style=flat-square&labelColor=10b981&color=1c1b2e)](https://lucas16716.github.io/lp-digitalbank/)&nbsp;
[![Feito com AXIS](https://img.shields.io/badge/desenvolvido%20com-AXIS-e8e4de?style=flat-square&labelColor=3437e6&color=1c1b2e)](https://github.com/lucas16716/axis)&nbsp;
[![Finalidade Estudo](https://img.shields.io/badge/finalidade-estudo-e8e4de?style=flat-square&labelColor=orange&color=1c1b2e)]()&nbsp;
[![Licença](https://img.shields.io/badge/licença-MIT-e8e4de?style=flat-square&labelColor=ef4444&color=1c1b2e)](./LICENSE)

</div>

<p align="center">
  <a href="#projeto">Projeto</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#o-que-pratiquei">O que pratiquei</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#tecnologias">Tecnologias</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#estrutura">Estrutura</a>
</p>

<h2 id="projeto">PROJETO</h2>

O BuildHub é uma landing page de produto SaaS fictício para uma plataforma de aprendizado de programação. A interface foi gerada pelo Canva IA como ponto de partida — a partir dela, codifiquei tudo do zero com minha própria estrutura de código, aplicando o [AXIS](https://github.com/lucas16716/axis) como arquitetura Sass e explorando recursos que o desafio exigiu, como menu mobile CSS-only, sistema de grid responsivo e animação de contadores com JavaScript.

🌐 [Acesse o projeto](https://lucas16716.github.io/buildhub/)

<h2 id="o-que-pratiquei">O QUE PRATIQUEI</h2>

- 🏗️ **Arquitetura AXIS:** aplicação das cinco camadas em um projeto de produto real com mais seções e complexidade
- 📐 **Sistema de grid responsivo:** uso de `grid-3`, `grid-2-md`, `grid-1-sm` e `grid-auto` para layouts adaptativos
- 📱 **Menu mobile CSS-only:** navegação hambúrguer funcional com `<input type="checkbox">` sem JavaScript
- 🎞️ **Animação de contadores:** `IntersectionObserver` com JavaScript vanilla para acionar contadores ao entrar na viewport da seção de resultados
- ♿ **Acessibilidade:** aplicação rigorosa de conceitos de acessibilidade, exemplos como: `aria-labelledby`, `aria-hidden`, `sr-only`, `aria-label` em links e controles interativos, navegação por teclado (`:focus-visible` ring), além de uma estrutura completamente semântica
- 🔍 **SEO e social:** Open Graph, Twitter Card, canonical URL e keywords configurados
- ⚡ **Otimização de produção:** CSS e JS minificados para produção

<h2 id="tecnologias">TECNOLOGIAS</h2>

| Tecnologia | Uso |
|---|---|
| HTML5 | Código semântico, acessível e completo com meta tags de SEO e Open Graph |
| Sass (SCSS) | Arquitetura modular AXIS com design tokens |
| JavaScript | Animação de contadores com `IntersectionObserver` e fechamento automático do menu toggle |
| CSS | Compilado e minificado via Live Sass Compiler |

<h2 id="estrutura">ESTRUTURA</h2>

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
│       ├── layout/          → Container, flex e grid (AXIS)
│       ├── components/      → Button, card, badge e link (AXIS)
│       ├── sections/        → header, hero, features, results, contact, footer
│       └── main.scss        → Ponto de entrada único
└── index.html
```

<h2>📝 LICENÇA</h2>

Este projeto está licenciado sob a licença MIT — veja o arquivo [LICENSE](./LICENSE) para mais detalhes.

<h2>🧑🏻‍💻 AUTOR</h2>

Desenvolvido por [Lucas Couto](https://linkedin.com/in/lucas-coutoti).  
Veja meu trabalho em [Lucas Code](https://bio.site/lucascode).