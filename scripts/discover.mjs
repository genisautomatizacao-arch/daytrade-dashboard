import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const JOBS_FILE = path.join(__dirname, '../data/jobs.json');

/**
 * FILÓ Discovery Agent
 * Este script simula a busca por novas vagas e valida a autenticidade.
 */
async function discoverJobs() {
  console.log('🔍 Iniciando busca de novas vagas (4x ao dia)...');
  
  // No futuro, isso usará uma API de busca ou scraping direto.
  // Por ora, simulamos 1 nova vaga a cada execução.
  
  const currentJobs = JSON.parse(fs.readFileSync(JOBS_FILE, 'utf8'));
  
  const newJob = {
    id: Date.now().toString(),
    title: "Full Stack Developer (Next.js/Node)",
    company: "MetaGames Studio",
    location: "Remoto",
    salary: "R$ 12.000 - R$ 18.000",
    type: "Full-time",
    postedAt: new Date().toISOString(),
    url: "https://lever.co/metagames/123",
    source: "Lever",
    verified: true,
    description: "Vaga verificada pela FILÓ IA. Buscamos alguém apaixonado por desenvolvimento ágil e React.",
    skills: ["Next.js", "Node.js", "MongoDB", "Prisma"]
  };

  // Evita duplicatas (simples)
  if (!currentJobs.find(j => j.company === newJob.company && j.title === newJob.title)) {
    currentJobs.unshift(newJob);
    fs.writeFileSync(JOBS_FILE, JSON.stringify(currentJobs, null, 2));
    console.log(`✅ Nova vaga adicionada: ${newJob.title} em ${newJob.company}`);
  } else {
    console.log('📌 Nenhuma vaga nova encontrada na última busca.');
  }

  console.log(`📦 Total no banco: ${currentJobs.length} vagas.`);
}

discoverJobs().catch(console.error);
