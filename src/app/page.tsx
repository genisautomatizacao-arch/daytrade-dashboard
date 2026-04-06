import React from 'react';
import { Search, Sparkles, Filter, Globe, Github, Linkedin, Briefcase } from 'lucide-react';
import { JobCard } from '@/components/JobCard';
import { kv } from '@vercel/kv';
import fallbackJobs from '../../data/jobs.json';

// Tornamos a Home um Server Component para buscar os dados direto do KV
export default async function Home({
  searchParams,
}: {
  searchParams?: { q?: string };
}) {
  const query = searchParams?.q || '';
  
  // Buscar vagas do KV (Vercel) com fallback para o JSON local
  let jobs: any[] = [];
  try {
    jobs = (await kv.get('filo_jobs')) || fallbackJobs;
  } catch (e) {
    console.error('KV not connected, using fallback data:', e);
    jobs = fallbackJobs;
  }

  // Filtrar resultados (lado do servidor para melhor performance)
  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(query.toLowerCase()) ||
    job.company.toLowerCase().includes(query.toLowerCase()) ||
    job.skills?.some((skill: string) => skill.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 px-6 py-4 flex justify-between items-center backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            <Briefcase className="text-slate-900" size={24} />
          </div>
          <span className="text-2xl font-black tracking-tight text-white italic">FILÓ <span className="text-primary not-italic">JOBS</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-400">
          <a href="#" className="hover:text-primary transition-colors">Vagas</a>
          <a href="#" className="hover:text-primary transition-colors">Empresas</a>
          <a href="#" className="hover:text-primary transition-colors">Comunidade</a>
          <button className="px-5 py-2.5 bg-primary text-slate-900 rounded-xl hover:scale-105 active:scale-95 transition-all shadow-[0_4px_15px_rgba(16,185,129,0.2)]">
            Postar Vaga
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-center relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/20 blur-[120px] rounded-full -z-10" />
        
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in text-slate-300">
          <Sparkles className="text-primary" size={16} />
          <span className="text-sm font-bold uppercase tracking-widest">IA Discovery v2.0 Ativada</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-tight text-gradient">
          Encontre seu próximo desafio <br /> 
          <span className="text-primary">validado por IA.</span>
        </h1>
        
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-medium">
          O primeiro portal de vagas que utiliza inteligência artificial para buscar, <br className="hidden md:block" /> 
          verificar e categorizar oportunidades reais em tempo real.
        </p>

        {/* Search Bar - Agora usando query params para Server Component search */}
        <form action="/" method="GET" className="max-w-3xl mx-auto glass p-2 rounded-2xl flex flex-col md:flex-row gap-2 shadow-2xl">
          <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl border border-white/5">
            <Search className="text-slate-500" size={20} />
            <input 
              name="q"
              type="text" 
              placeholder="Cargo, empresa ou tecnologia..." 
              defaultValue={query}
              className="bg-transparent border-none outline-none w-full text-white placeholder:text-slate-600 font-medium"
            />
          </div>
          <button type="submit" className="px-8 py-3 bg-primary text-slate-900 font-bold rounded-xl hover:brightness-110 active:scale-95 transition-all">
            Buscar Vagas
          </button>
        </form>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl font-black text-white">4x</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Buscas ao dia</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-black text-white">100%</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Verificação IA</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-black text-white">{jobs.length}+</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Vagas Tech</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-black text-white">50ms</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Latência</div>
          </div>
        </div>
      </section>

      {/* Main Content: Jobs List */}
      <main className="py-20 px-6 max-w-5xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-black text-white mb-2">Vagas em Destaque</h2>
            <p className="text-slate-500 font-medium">As melhores oportunidades de tecnologia hoje.</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all">
            <Filter size={18} />
            <span className="text-sm font-bold">Filtros</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job: any) => (
              <JobCard key={job.id} job={job} />
            ))
          ) : (
            <div className="text-center py-20 glass rounded-3xl">
              <p className="text-slate-500 font-bold text-xl text-slate-400">Nenhuma vaga encontrada para "{query}"</p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-slate-950/50">
        {/* ... mesmo footer ... */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Briefcase className="text-slate-900" size={18} />
              </div>
              <span className="text-xl font-black tracking-tight text-white italic">FILÓ <span className="text-primary not-italic">JOBS</span></span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              O futuro do recrutamento é descentralizado, transparente e movido por IA. 
              Conectando talentos a empresas reais.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs">Empresa</h4>
            <a href="#" className="text-slate-500 hover:text-primary transition-colors text-sm font-medium">Sobre Nós</a>
            <a href="#" className="text-slate-500 hover:text-primary transition-colors text-sm font-medium">Privacidade</a>
            <a href="#" className="text-slate-500 hover:text-primary transition-colors text-sm font-medium">Termos</a>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs">Siga-nos</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-slate-900 transition-all"><Linkedin size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-slate-900 transition-all"><Github size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-slate-900 transition-all"><Globe size={20} /></a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 text-center">
          <p className="text-slate-600 text-xs font-bold uppercase tracking-widest">© 2026 FILÓ JOBS — Todos os direitos reservados</p>
        </div>
      </footer>
    </div>
  );
}
