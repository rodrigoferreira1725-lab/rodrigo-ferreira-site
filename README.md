# Rodrigo Ferreira — Landing Page & Blog

Site pessoal profissional focado em Tecnologia, Dados e Inteligência Artificial.

## Estrutura do Projeto

```
rodrigo-ferreira-site/
├── index.html                  # Landing page principal
├── favicon.svg                 # Ícone do site (hexágono RF)
├── robots.txt                  # Configuração para crawlers
├── sitemap.xml                 # Mapa do site para SEO
├── README.md                   # Este arquivo
│
├── assets/
│   ├── css/
│   │   └── styles.css          # Design system centralizado
│   ├── js/
│   │   └── main.js             # JavaScript compartilhado
│   └── images/
│       ├── perfil.jpg           # Foto hero (248 KB)
│       └── perfil-avatar.jpg    # Avatar para artigos (72 KB)
│
└── artigos/
    ├── artigo1.html             # Como estruturar dados antes de pensar em IA
    ├── artigo2.html             # Por que a maioria das automações falha
    ├── artigo3.html             # Dashboards que executivos realmente leem
    └── artigo4.html             # Agentes autônomos: o que funciona e o que é hype
```

## Stack

- **HTML5** semântico com meta tags OG e SEO
- **Tailwind CSS** (via CDN) + CSS customizado centralizado
- **Lucide Icons** (via CDN)
- **Google Fonts**: Inter, Bricolage Grotesque, JetBrains Mono

## Deploy

O projeto é 100% estático — pode ser publicado em qualquer serviço de hospedagem:

- **Vercel**: `vercel deploy`
- **Netlify**: arrastar a pasta no dashboard
- **GitHub Pages**: configurar a pasta como source
- **Cloudflare Pages**: conectar o repositório

### Antes de publicar

1. Atualizar o domínio em `robots.txt` e `sitemap.xml`
2. Adicionar URLs reais nos links de redes sociais (LinkedIn, GitHub, Twitter)
3. Configurar um serviço de e-mail para o formulário de contato (ex: Formspree, Resend)

## Licença

Todos os direitos reservados © 2026 Rodrigo Ferreira.
