# Eloa — sistema visual e experiência

Eloa é a proposta de nova marca desta branch. O símbolo representa elos que conectam cuidado, operação e crescimento. A assinatura comercial é **“Sua clínica inteira. No mesmo ritmo.”**. A disponibilidade jurídica da marca e de domínio não foi pesquisada.

## Arquitetura de produto

- `/`: apresentação comercial da plataforma, catálogo de módulos por área e configurador de interesse.
- `/admin`: workspace autenticado, com permissões e espaços de trabalho existentes.
- `/c/:slug`: site de cada clínica e agendamento público. Mantém a identidade da clínica.
- Confirmação, triagem, propostas e TV mantêm suas rotas e contratos de API.

## Identidade

Índigo profundo para ação, superfícies claras com tom cinza-azulado, texto azul-escuro e bordas discretas. Acento de ação secundária em rosa/âmbar. As cores de status continuam semânticas. Manrope na interface; serifada editorial apenas em destaques da landing. Logo vetorial em `public/eloa.svg`, também renderizado pelo componente de marca. O nome interno `PulsoLogo` foi mantido para compatibilidade.

Os tokens do workspace ficam em `src/styles/tokens.css`. A camada `src/styles/eloa-ui.css` é carregada após os estilos existentes e define a hierarquia compartilhada. A landing usa `src/styles/product.css`, isolada pela classe `.eloa-site`, com paleta clara própria mesmo quando o workspace está em modo escuro.

## Workspace

- Menu lateral de 254 px, recolhível, com grupos expansíveis, clínica ativa e espaços por função.
- Barra de contexto no desktop; menu em gaveta no celular.
- Busca existente por Ctrl/⌘K, atalhos e acesso por permissão preservados.
- Visão geral: título → atalhos de tarefas → indicadores → caixa e prioridades → agenda e funil.
- Indicadores alinhados à esquerda, valores legíveis, ícones pequenos e sem sombras decorativas.
- Painéis com raio de 12 px, borda sutil e respiro de 24 px. Controles com raio de 8 px.
- Tabelas, filtros, filas, formulários e telas de módulos usam os mesmos tokens e superfícies.
- Conteúdo funcional de agenda, prontuário, conversas, cobranças e integrações preservado.

## Landing comercial

O catálogo apresenta 11 ofertas: Agenda & recepção, Pacientes & prontuário, CRM & recuperação, WhatsApp & equipe, Financeiro & Pix, Site & agendamento, Assistentes de IA, Inteligência SUS, Serviços & contratos, Relatórios de gestão e Multiclínicas & API.

Cada oferta expõe o problema atendido, funcionalidades existentes e seleção individual. O configurador gera um resumo copiável. Sem contato comercial configurado, não simula envio de leads. Preços, implantação e dependências devem ser acordados na proposta. A seleção comercial não implementa licenciamento ou bloqueio técnico de módulos.

A prévia do hero tem dados fictícios, identificados como demonstração visual. Não usar depoimentos, números de resultado ou garantias sem evidência.

## Responsividade e acessibilidade

Menu móvel controlado por botão com estado expandido; filtros e seleções com `aria-pressed`; FAQ com `details/summary`; links para pular ao conteúdo; foco visível; respeito a movimento reduzido. Grades de três, duas ou uma coluna conforme largura. Tema escuro do painel preservado.

## Compatibilidade

Nomes de ambiente `PULSO_*`, armazenamento local, eventos, bancos, IDs, endpoints e nome técnico do pacote permanecem compatíveis. A mudança é de marca pública e experiência, sem migração de dados. Créditos e licença original permanecem no repositório.

## Verificação

Executar `npm run typecheck`, `npm run build` e `npm test`. Conferir landing, login, dashboard e módulos em 360, 390 e 1440 px, incluindo tema escuro. Validar seleção/remoção de módulos, filtros, FAQ, menu móvel, navegação autenticada e preservação do site da clínica. A suíte de integração depende da base SUS indexada disponível no ambiente.
