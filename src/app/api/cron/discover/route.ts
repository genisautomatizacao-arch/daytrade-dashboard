import { NextRequest, NextResponse } from 'next/server';
import { kv } from '@vercel/kv';

/**
 * FILÓ Jobs - AI Discovery Agent (Cron Version)
 * Schedule: 0 */6 * * * (4x / dia)
 */
export async function GET(request: NextRequest) {
  // 1. Verificação de Segurança (CRON_SECRET)
  // Vercel envia um Bearer Token se configurado no vercel.json
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return new NextResponse('Não autorizado', { status: 401 });
  }

  try {
    console.log('🔍 [Cron] Iniciando busca automatizada por vagas...');
    
    // Recuperar vagas atuais do KV
    const jobs: any[] = (await kv.get('filo_jobs')) || [];
    
    // Simulação do Discovery Agent (Aqui entraria a lógica de search_web/scraping)
    const newJob = {
      id: Date.now().toString(),
      title: "Desenvolvedor Backend (Node.js/TypeScript)",
      company: "MetaGames AI",
      location: "Remoto",
      salary: "R$ 14.000 - R$ 20.000",
      type: "Full-time",
      postedAt: new Date().toISOString(),
      url: "https://gupy.io/metagames/backend-001",
      source: "Gupy",
      verified: true,
      description: "Vaga verificada via FILÓ Discovery Agent. Foco em escalabilidade e microsserviços.",
      skills: ["Node.js", "TypeScript", "PostgreSQL", "Docker"]
    };

    // Evitar duplicatas simples
    const exists = jobs.find(j => j.company === newJob.company && j.title === newJob.title);
    
    if (!exists) {
      jobs.unshift(newJob);
      // Salvar de volta no KV (limitando a 100 vagas para economia)
      await kv.set('filo_jobs', jobs.slice(0, 100));
      console.log(`✅ [Cron] Adicionada vaga: ${newJob.title}`);
    } else {
      console.log('📌 [Cron] Nenhuma vaga nova descoberta nesta busca.');
    }

    return NextResponse.json({ success: true, count: jobs.length });
  } catch (error) {
    console.error('❌ [Cron] Erro na busca por vagas:', error);
    return NextResponse.json({ success: false, error: 'Falha no Discovery Agent' }, { status: 500 });
  }
}
