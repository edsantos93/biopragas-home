# Bio Pragas — proposta de nova home

Home responsiva de apresentação, publicada em https://edsantos93.github.io/biopragas-home/.

## Executar localmente

Requisitos: Python 3 e Node.js para a checagem de sintaxe.

```sh
npm start
# http://127.0.0.1:4174
npm run check
```

HTML, CSS e JavaScript sem framework, build ou dependências npm. O conteúdo publicável fica em `dist/`. O branch `gh-pages` contém somente esses arquivos.

## UI e UX

- Direção visual própria em vermelho, grafite e branco; tipografia Barlow Condensed e Manrope hospedada localmente.
- Marca nominativa Bio Pragas na interface. O arquivo do símbolo atual não foi recuperado porque o servidor de origem estava indisponível; conferir a aplicação da marca com a empresa antes de implantação.
- H1 comercial e local: Desentupidora e dedetizadora em São Paulo.
- Exploração de três famílias de serviços e acesso às soluções complementares.
- Seleção de serviço, região e ambiente preservada no contato.
- Diálogos nativos, FAQ e menu móvel com navegação por teclado.
- WhatsApp e telefone reais; mensagem preparada somente é enviada quando o visitante confirmar no WhatsApp.
- Movimento reduzido respeitado; nenhuma biblioteca de animação ou analytics.

## SEO e privacidade da prévia

O HTML publicado contém `noindex,nofollow,noarchive`, também para Googlebot. Não remover essas diretivas antes de aprovação explícita. O link é público para apresentação, mas solicita aos buscadores que não o indexem. Noindex não é controle de acesso.

Há title, description, canonical, Open Graph, hierarquia de títulos e entidade comercial com dados verificados no site original em 04/12/2026. O domínio oficial não foi alterado. Não foi criada uma réplica das páginas internas nem uma migração WordPress.

Não existe formulário com envio a servidor, backend, cadastro ou coleta por analytics. Serviço e região permanecem no navegador até a abertura opcional de WhatsApp. A política exibida descreve esta prévia, não substitui a política institucional da empresa.

## Imagens e conteúdo

Fotografias reais ilustrativas de Pexels e Unsplash; não são apresentadas como equipe, clientes, frota ou trabalhos da Bio Pragas. Fontes e autores em `asset-sources.json`; licenças das fontes tipográficas em `dist/assets/`. Marca, contatos e nove serviços consultados no site oficial; aluguel de maquinários também consta da navegação original. Não há depoimentos, avaliações, selos ou estatísticas inventadas.

Conteúdo, cobertura, horários, direitos de marca e fluxo comercial devem ser homologados pela empresa antes de eventual produção. A informação de atendimento 24 horas corresponde ao site original; a interface orienta confirmar disponibilidade e cobertura diretamente com a equipe.

## Atualizar o GitHub Pages

Após revisar e confirmar as alterações em `main`, publicar a árvore `dist/` no branch `gh-pages`, mantendo a diretiva noindex. A configuração Pages usa a raiz desse branch e HTTPS. Nenhum domínio de Sites/ChatGPT faz parte desta publicação.
