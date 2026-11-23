# DiegoCodes

Site institucional, portfólio e currículo digital de Diego Ewerton. O projeto apresenta serviços de desenvolvimento web, estudos de caso, identidades visuais, depoimentos e canais de contato com foco em negócios locais e profissionais de Recife.

Produção: [diegocodes.com.br](https://diegocodes.com.br)

## Visão geral

O site foi construído com Next.js e App Router, possui uma home comercial, uma área completa de projetos e uma página de currículo. A experiência visual combina tipografia editorial, paleta escura com roxo e verde e animações progressivas, com o conteúdo principal visível desde o HTML inicial.

Principais recursos:

- Home responsiva com apresentação, projetos, serviços, processo, depoimentos, perfil profissional, FAQ e formulário de contato.
- Portfólio com listagem e páginas individuais renderizadas no servidor.
- Currículo em `/cv`, com experiências, formação, certificados, stack e contribuições públicas do GitHub.
- Download do currículo em PDF diretamente pela pasta pública do projeto.
- Hero inspirada no componente Prisma, com vídeo de fundo, tipografia em destaque e CTAs do portfólio. Uma imagem local aparece antes do vídeo e atende visitantes com economia de dados ou preferência por movimento reduzido. O vídeo pausa automaticamente fora da tela.
- Faixa de diferenciais inspirada no Astro Mission Band, com bolhas em canvas, paleta roxa e verde, miniaturas reais e rolagem contínua dos indicadores. A preferência por movimento reduzido apresenta os quatro indicadores em uma grade estática.
- Navegação responsiva, rolagem suave e transições entre páginas.
- Integração com WhatsApp e eventos personalizados para Meta Pixel e `dataLayer`.
- SEO local com metadata, Open Graph, JSON-LD, sitemap e robots.

## Tecnologias

| Camada | Tecnologias |
| --- | --- |
| Aplicação | Next.js 16, React 18, TypeScript |
| Estilos | Tailwind CSS 3, CSS Modules, CSS custom properties |
| Movimento | Motion, Framer Motion e animações CSS |
| Visual WebGL | OGL |
| Interface | Lucide React, React Icons e Radix UI |
| Imagens | `next/image` e Sharp |
| Produção | Node.js, Next.js server e PM2 |

## Rotas

| Rota | Finalidade | Indexação |
| --- | --- | --- |
| `/` | Página institucional e comercial | Sim |
| `/projetos` | Portfólio completo | Sim |
| `/projetos/[slug]` | Estudo de caso de cada projeto | Sim |
| `/cv` | Currículo profissional e atividade no GitHub | Não |
| `/robots.txt` | Regras para mecanismos de busca | Sim |
| `/sitemap.xml` | Sitemap gerado pelo App Router | Sim |
| `/opengraph-image` | Imagem social dinâmica | Sim |

A página `/demo` existe para testes internos de componentes visuais e não faz parte da navegação principal.

## Estrutura do projeto

```text
app/
  cv/page.tsx                 Currículo digital
  projetos/page.tsx          Listagem do portfólio
  projetos/[slug]/page.tsx   Estudos de caso
  layout.tsx                 Fontes, metadata e Meta Pixel
  page.tsx                   Composição da home
  opengraph-image.tsx        Preview social dinâmico
  robots.ts                  Regras de indexação
  sitemap.ts                 Sitemap dinâmico

components/
  cv/                        Componentes específicos do currículo
  ui/                        Primitivos de movimento e efeitos visuais
  Hero.tsx                   Integração da hero Prisma com o WhatsApp
  Projects.tsx               Projetos selecionados
  InstagramIdentity.tsx      Projetos de identidade visual
  CTAFinal.tsx               Formulário e conversão por WhatsApp
  Navbar.tsx                 Navegação desktop e mobile

lib/
  contact.ts                 Contatos e canais profissionais
  contact-form.ts            Formatação e mensagem do formulário
  cv.ts                      Experiências, certificados e serviços do CV
  home-content.ts            Conteúdo das seções comerciais
  projects.ts                Dados e tipos dos projetos
  site.ts                    URL canônica do site
  whatsapp.ts                Geração centralizada de links do WhatsApp

public/
  curriculo/                 Currículo para download
  perfil/                    Fotografias profissionais
  projects/                  Capas e imagens do portfólio
  testimonials/              Imagens dos depoimentos

styles/
  globals.css                Tokens, layout, animações e estilos de impressão
```

## Desenvolvimento local

### Requisitos

- Node.js 20 ou superior.
- npm 10 ou superior.

### Instalação

```bash
git clone https://github.com/diegocoodes/Diegocodes.git
cd Diegocodes
npm ci
npm run dev
```

O ambiente local usa [http://localhost:3012](http://localhost:3012).

Para usar outra porta:

```bash
npm run dev -- -p 4312
```

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento na porta 3012 |
| `npm run lint` | Executa as regras do ESLint para Next.js |
| `npm run typecheck` | Valida os tipos sem gerar arquivos |
| `npm run build` | Gera o build otimizado de produção |
| `npm run check` | Executa typecheck, ESLint e build em sequência |
| `npm run start` | Serve o build de produção na porta 3012 |

## Variáveis de ambiente

O projeto funciona com valores padrão, mas aceita as seguintes substituições:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=5581992388506
NEXT_PUBLIC_PORTFOLIO_URL=https://diegocodes.com.br
```

| Variável | Uso |
| --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número usado pelos CTAs e pelo formulário de contato |
| `NEXT_PUBLIC_PORTFOLIO_URL` | URL base para canonical, sitemap, JSON-LD e compartilhamento social |

Crie `.env.local` apenas no ambiente de desenvolvimento. Arquivos locais de ambiente não devem ser versionados.

## Atualização de conteúdo

- Informações de contato e mensagem padrão do WhatsApp: `lib/contact.ts`.
- Projetos, capas, links e estudos de caso: `lib/projects.ts`. Use `featuredOnHome: false` para manter um projeto apenas no portfólio completo.
- Serviços, processo, depoimentos e FAQ: `lib/home-content.ts`.
- Experiência, formação, certificados e links do currículo: `lib/cv.ts`.
- PDF do currículo: `public/curriculo/` e `components/cv/CvPrintButton.tsx`.
- Tecnologias apresentadas no currículo: `components/cv/TechIconGrid.tsx`.
- Textos e estrutura da home: componentes correspondentes em `components/`.
- Paleta, espaçamentos e movimento: `styles/globals.css` e `tailwind.config.ts`.

Ao adicionar um projeto, use um `slug` único e forneça `metaTitle`, `metaDescription`, textos alternativos e imagens otimizadas. As páginas individuais e o sitemap são derivados automaticamente de `portfolioProjects`.

## Acessibilidade e movimento

- Elementos interativos possuem estados de foco e áreas de toque adequadas.
- O menu mobile gerencia foco, tecla Escape e bloqueio de rolagem.
- Imagens relevantes possuem texto alternativo.
- Seções seguem uma hierarquia semântica de títulos.
- Animações e o marquee do currículo são desativados com `prefers-reduced-motion`.
- O título e os botões da home aparecem sem depender de JavaScript ou de uma animação de abertura.

## SEO e analytics

Os metadados globais ficam em `app/layout.tsx`. Projetos geram metadados individuais em `app/projetos/[slug]/page.tsx`. A home também publica dados estruturados de pessoa, serviço profissional e website.

O layout prepara a fila do Meta Pixel antes da hidratação e carrega o SDK com `lazyOnload`, após o carregamento da página, em um momento ocioso. Elementos com `data-track` são capturados por `components/AnalyticsBridge.tsx`; os eventos do Pixel aguardam na fila até o SDK carregar, e o `dataLayer` recebe os eventos quando disponível. Visitantes que saem antes do SDK carregar podem não enviar o PageView.

Os projetos da home e do portfólio aparecem em uma grade estática com três colunas no desktop, duas no tablet e uma no celular. Na home, oito projetos e um card de contato completam a grade 3×3. Os cards usam molduras de monitor, imagens responsivas e carregamento lazy. As capturas das seções iniciais ficam em `public/projects/*-hero.webp`. Os depoimentos de clientes são apresentados como citações; os textos em `testimonialExamples` são identificados como exemplos ilustrativos. As descrições das entregas ficam em uma área separada de resultados de projetos.

O currículo usa `noindex, nofollow` intencionalmente e, por isso, não é incluído no sitemap público.

## Publicação em produção

O domínio `diegocodes.com.br` é publicado pela integração do GitHub com o hPanel da Hostinger, usando a branch `master`.

Fluxo de publicação:

```bash
npm ci
npm run check
```

Após enviar a alteração para `master`, acompanhe o deploy no hPanel. Se a publicação automática estiver desativada, inicie o deploy pelo painel.

### Cache de HTML e arquivos estáticos

O layout raiz define `revalidate = 0`: as páginas são renderizadas por requisição e o Next.js envia `Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate`. Isso impede que o HTML de um build antigo continue sendo distribuído com referências a CSS/JavaScript removidos. O custo é renderizar o HTML no servidor em cada acesso; os arquivos estáticos com hash continuam usando cache longo.

Na primeira publicação dessa correção, limpe também o cache já armazenado: **hPanel → Sites → Painel do site → Desempenho → CDN → Limpar cache (Flush cache)**. A alteração no código não invalida cópias que a CDN já guardou. Se houver regras personalizadas forçando cache de HTML, remova essa sobreposição para respeitar os cabeçalhos da aplicação.

Validação após o deploy, usando a URL normal, sem parâmetros para contornar o cache:

```bash
curl -I https://diegocodes.com.br/
curl -I https://diegocodes.com.br/cv
```

Confirme `Cache-Control` com `private` e `no-store` nas páginas. No Network do navegador, os arquivos CSS referenciados devem responder `200` com `Content-Type: text/css`. Um HTML antigo com `x-hcdn-cache-status: HIT` e CSS com `404` indica que ainda há cache antigo na infraestrutura.

Antes de publicar, confirme que a home, o portfólio, `/cv`, o formulário e o download do PDF funcionam em desktop e mobile.

### Consumo de recursos e segurança

O projeto limita a coleta e a geração de páginas do build com `experimental.cpus: 1` e as threads libvips por imagem com `experimental.imgOptConcurrency: 1`. Essas opções são experimentais: reduzem o paralelismo dessas operações, mas não limitam todos os processos e threads do Node.js. O build e a primeira otimização de imagens podem demorar mais. A otimização de imagens continua ativa.

O formulário cancela seus dois timers ao desmontar e bloqueia submissões simultâneas. Os links compartilham o controle da rolagem para cancelar a animação anterior, inclusive ao sair da página. O gradiente opcional desenha apenas uma vez quando `Breathing` está desativado; quando ativo, pausa fora da tela, com a aba oculta ou com movimento reduzido. Esses efeitos rodam no navegador.

As correções de segurança atualizam Next.js e sua configuração ESLint para 16.4.6, Sharp para 0.35.5 e a CLI shadcn para 4.23.0, além das dependências transitivas no lockfile. O override de `minimatch` aplica-se somente a `@ts-morph/common@0.27.0`, usado pela CLI: ele corrige a versão 10 sem substituir o contrato de API da versão 3 utilizada por outros pacotes. A seleção de arquivos por globs e exclusões pelo ts-morph foi verificada. Remova esse override quando a CLI adotar uma versão corrigida dessa dependência.

Não há workers próprios, filas de jobs, `setInterval` ou configuração PM2 versionada. Instalar a CLI e seu SDK MCP não inicia servidores automaticamente. Na hospedagem, confira o comando de inicialização e a quantidade efetiva de instâncias antes de alterar o gerenciador; mantenha o build separado do servidor de produção. A proteção `revalidate = 0` contra HTML antigo da CDN permanece ativa.

As verificações desta atualização usam Node.js 22.23.5. Uma redução quantitativa do consumo exige comparar CPU, memória e processos/threads no servidor antes e depois, com carga equivalente; o teste local não mede a configuração da Hostinger.

Validação em 23 de novembro de 2026: TypeScript, ESLint e build aprovados; auditorias completas e de produção sem vulnerabilidades conhecidas. As verificações locais cobriram concorrência e cancelamento de animações/timers, preferência por movimento reduzido, navegação de projetos, menu mobile, PDF do currículo, imagem otimizada, Open Graph, cabeçalhos de cache e formulário de WhatsApp. As requisições externas do navegador foram bloqueadas para não enviar eventos de teste ao analytics nem mensagens.

## Convenções do repositório

- Branch de produção remota: `master`.
- Commits devem descrever o resultado entregue.
- Assets de produção ficam em `public/`; arquivos de editor, builds e dependências permanecem ignorados.
- Alterações de conteúdo devem preservar URLs, textos alternativos e configurações de SEO.

## Registros de atualização

- [Revisão visual e responsiva da home — 08/09/2026](docs/home-visual-refresh-2026-09-08.md)
- [Otimizações de desempenho — 07/09/2026](docs/performance-2026-09-07.md)
- [Fontes visuais do currículo](docs/cv-visual-sources.md)

## Licença

Projeto privado de DiegoCodes. O código, o conteúdo, as marcas e os assets não possuem licença de reutilização pública.
