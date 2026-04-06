---
name: Vercel Connection and Deployment (FILÓ Jobs)
description: Configuração e manutenção da automação de deploy na Vercel para o projeto de vagas.
---

# Deploy e Conexão Vercel - FILÓ Jobs

Este projeto já está conectado ao GitHub e configurado na Vercel. O fluxo de trabalho padrão é:

1. **Push para o GitHub**: Qualquer mudança na main dispara o deploy automático.
2. **Vercel KV**: O banco de dados de vagas reside no Vercel KV. O token e a URL estão nas variáveis de ambiente da Vercel.
3. **Cron Jobs**: O robô de busca de vagas roda 4x ao dia via Vercel Cron. A rota é `/api/cron/discover`.

## Instruções de Manutenção

- Para ver as vagas salvas, acesse o painel da Vercel -> Storage -> KV.
- Se a busca parar de funcionar, verifique o `CRON_SECRET` nas variáveis de ambiente.
- Use `npx vercel build` para testar se o build está quebrando antes do push.

## Contexto Histórico
- O projeto foi iniciado em Abril de 2026.
- A migração de arquivo JSON para KV foi feita para suportar o ambiente serverless da Vercel.
- Frequência da IA: a cada 6 horas (0 */6 * * *).
