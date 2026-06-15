import { useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import type { Despertar, LiberacaoAlma } from './types';

const CAMPO_NOME_PERSONAGEM = [
    'portador',
    'personagem',
    'nome_personagem',
    'usuario',
    'character_name',
    'nome',
] as const;
const CAMPO_NOME_PODER = [
    'nome_liberacao',
    'nome_poder',
    'liberacao',
    'poder',
    'zanpakuto',
] as const;
const CAMPO_HABILIDADE = [
    'habilidade',
    'habilidade_suprema',
    'descricao',
    'poder',
    'detalhes',
] as const;

// Mapeamento extra de colunas possíveis para as fotos no seu Supabase
const CAMPOS_FOTO_PORTADOR = [
    'foto_portador',
    'foto_personagem',
    'imagem_portador',
    'avatar',
    'foto',
] as const;
const CAMPOS_FOTO_DESPERTO = [
    'foto_desperto',
    'foto_despertado',
    'foto_liberacao',
    'imagem_desperto',
    'forma_desperta',
    'foto_forma_desperta',
] as const;

const OPCOES_FILTRO = [
    'Todos',
    'Shikai',
    'Bankai',
    'Resurrección',
    'Schrift',
    'Fullbring',
    'Shinigami',
    'Arrancar',
    'Quincy',
] as const;
type TipoFiltro = (typeof OPCOES_FILTRO)[number];

// CORREÇÃO: Mudado de Despertar para string para aceitar "Fullbring" e evitar erros estritos de compilação
const themeMap: Record<
    string,
    { ring: string; glow: string; card: string; chip: string; mediaBorder: string }
> = {
    Shikai: {
        ring: 'from-cyan-400/80 via-sky-500/60 to-indigo-500/80',
        glow: 'shadow-cyan-500/20',
        card: 'from-slate-900 via-slate-950 to-slate-900',
        chip: 'bg-cyan-400/10 text-cyan-100 ring-cyan-300/20',
        mediaBorder: 'border-cyan-500/20 group-hover:border-cyan-400/40',
    },
    Bankai: {
        ring: 'from-red-500/80 via-rose-500/60 to-orange-500/80',
        glow: 'shadow-red-500/20',
        card: 'from-slate-950 via-zinc-950 to-red-950/30',
        chip: 'bg-red-400/10 text-red-100 ring-red-300/20',
        mediaBorder: 'border-red-500/20 group-hover:border-red-400/40',
    },
    Resurrección: {
        ring: 'from-sky-300/80 via-cyan-400/70 to-stone-100/80',
        glow: 'shadow-sky-400/20',
        card: 'from-zinc-950 via-slate-950 to-sky-950/30',
        chip: 'bg-sky-300/10 text-sky-50 ring-sky-200/20',
        mediaBorder: 'border-sky-300/20 group-hover:border-sky-200/40',
    },
    Schrift: {
        ring: 'from-white/90 via-sky-400/70 to-indigo-500/80',
        glow: 'shadow-white/20',
        card: 'from-slate-950 via-slate-900 to-indigo-950/30',
        chip: 'bg-white/10 text-sky-50 ring-white/15',
        mediaBorder: 'border-white/10 group-hover:border-white/30',
    },
    Fullbring: {
        ring: 'from-emerald-500/80 via-green-500/60 to-teal-500/80',
        glow: 'shadow-emerald-500/20',
        card: 'from-slate-950 via-zinc-950 to-emerald-950/20',
        chip: 'bg-emerald-400/10 text-emerald-100 ring-emerald-300/20',
        mediaBorder: 'border-emerald-500/20 group-hover:border-emerald-400/40',
    },
};

function App() {
    const [liberacoes, setLiberacoes] = useState<any[]>([]);
    const [pesquisa, setPesquisa] = useState<string>('');
    const [filtroAtivo, setFiltroAtivo] = useState<TipoFiltro>('Todos');
    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState<string>('');

    function extrairTexto(row: Record<string, unknown>, campos: readonly string[]) {
        for (const campo of campos) {
            const valor = row[campo];
            if (typeof valor === 'string' && valor.trim()) return valor.trim();
        }
        return '';
    }

    function normalizarLiberacao(row: Record<string, unknown>): any {
        const tipo = typeof row.tipo_despertar === 'string' ? row.tipo_despertar : 'Shikai';

        const fotoPortadorDetectada = extrairTexto(row, CAMPOS_FOTO_PORTADOR);
        const fotoDespertoDetectada = extrairTexto(row, CAMPOS_FOTO_DESPERTO);

        return {
            id: String(row.id ?? crypto.randomUUID()),
            usuario: extrairTexto(row, CAMPO_NOME_PERSONAGEM) || 'Personagem não informado',
            nome_liberacao: extrairTexto(row, CAMPO_NOME_PODER) || 'Poder não informado',
            tipo_despertar: (['Shikai', 'Bankai', 'Resurrección', 'Schrift', 'Fullbring'].includes(
                tipo,
            )
                ? tipo
                : 'Shikai') as Despertar,
            comando_ativacao: String(row.comando_ativacao ?? ''),
            habilidade_suprema: extrairTexto(row, CAMPO_HABILIDADE) || 'Sem descrição registrada.',
            raca:
                typeof row.raca === 'string'
                    ? row.raca.trim()
                    : typeof row.afiliacao === 'string'
                      ? row.afiliacao.trim()
                      : '',
            foto_portador: fotoPortadorDetectada || '#',
            foto_desperto: fotoDespertoDetectada || '#',
            created_at: typeof row.created_at === 'string' ? row.created_at : undefined,
        };
    }

    async function carregarLiberacoes() {
        if (!isSupabaseConfigured) {
            setLoading(false);
            setFeedback('Configure as variáveis de ambiente do Supabase para carregar o arquivo.');
            return;
        }
        setLoading(true);
        const { data, error } = await supabase
            .from('liberacoes_almas')
            .select('*')
            .order('id', { ascending: true });
        if (error) {
            setFeedback(`Erro: ${error.message}`);
        } else {
            setLiberacoes(
                ((data ?? []) as Array<Record<string, unknown>>).map(normalizarLiberacao),
            );
            setFeedback('');
        }
        setLoading(false);
    }

    useEffect(() => {
        void carregarLiberacoes();
    }, []);

    const personagensFiltrados = liberacoes.filter((item) => {
        const bateNome = item.usuario.toLowerCase().includes(pesquisa.toLowerCase());
        if (filtroAtivo === 'Todos') return bateNome;

        const bateCategoria =
            item.tipo_despertar.toLowerCase() === filtroAtivo.toLowerCase() ||
            (item.raca && item.raca.toLowerCase() === filtroAtivo.toLowerCase());

        return bateNome && bateCategoria;
    });

    return (
        <main className="min-h-screen bg-slate-950 text-slate-100">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
                {/* HEADER */}
                <header className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 p-7 backdrop-blur-xl sm:p-10">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.15),transparent_35%)]" />
                    <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl">
                        Archives of Soul
                    </h1>
                    <p className="max-w-2xl text-sm mt-2 text-slate-400">
                        Dossiê e monitoramento visual das frequências espirituais ativas.
                    </p>
                </header>

                {/* PAINEL DE CONTROLES */}
                <section className="space-y-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div className="relative w-full max-w-md">
                            <input
                                type="text"
                                placeholder="Filtrar registro por nome..."
                                value={pesquisa}
                                onChange={(e) => setPesquisa(e.target.value)}
                                className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-2.5 text-sm outline-none focus:border-cyan-500/50"
                            />
                            {pesquisa && (
                                <button
                                    onClick={() => setPesquisa('')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-300">
                                    Limpar
                                </button>
                            )}
                        </div>

                        <button
                            onClick={() => void carregarLiberacoes()}
                            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-200 hover:bg-white/10 shrink-0">
                            {loading ? 'Sincronizando...' : 'Recarregar Arquivo'}
                        </button>
                    </div>

                    {/* SELETORES DE FILTRO */}
                    <div className="flex flex-wrap gap-2 border-y border-white/5 py-3">
                        {OPCOES_FILTRO.map((opcao) => {
                            const isSelected = filtroAtivo === opcao;
                            return (
                                <button
                                    key={opcao}
                                    type="button"
                                    onClick={() => setFiltroAtivo(opcao)}
                                    className={`rounded-lg px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider transition-all duration-200 ${
                                        isSelected
                                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_15px_rgba(34,211,238,0.1)]'
                                            : 'bg-white/5 text-slate-400 border border-transparent hover:bg-white/10 hover:text-slate-200'
                                    }`}>
                                    {opcao}
                                </button>
                            );
                        })}
                    </div>

                    {feedback && <div className="text-sm text-red-400">{feedback}</div>}

                    {personagensFiltrados.length === 0 && !loading ? (
                        <div className="rounded-2xl border border-white/5 bg-slate-900/20 p-12 text-center text-slate-500 font-mono text-sm">
                            Nenhuma assinatura de energia correspondente aos filtros aplicados.
                        </div>
                    ) : null}

                    {/* GRID DE CARDS */}
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {personagensFiltrados.map((item) => {
                            // CORREÇÃO: Forçando tratamento de busca em string segura para evitar erros de tipagem no deploy
                            const theme = themeMap[String(item.tipo_despertar)] || themeMap.Shikai;
                            const foto1Valida = item.foto_portador && item.foto_portador !== '#';
                            const foto2Valida = item.foto_desperto && item.foto_desperto !== '#';

                            return (
                                <article
                                    key={item.id}
                                    className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-gradient-to-br ${theme.card} p-5 shadow-xl transition-all duration-300 hover:-translate-y-1 ${theme.glow} ${theme.mediaBorder.split(' ')[0]}`}>
                                    <div
                                        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.ring} opacity-0 transition duration-500 group-hover:opacity-20`}
                                    />

                                    {/* PAINEL DE IMAGENS */}
                                    <div className="grid grid-cols-2 gap-3 mb-4">
                                        {/* Imagem 1: Portador */}
                                        <div
                                            className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl border bg-slate-950/60 transition-all duration-500 ${theme.mediaBorder}`}>
                                            {foto1Valida ? (
                                                <img
                                                    src={item.foto_portador}
                                                    alt={item.usuario}
                                                    referrerPolicy="no-referrer"
                                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-900/40 p-2 text-center">
                                                    <span className="text-[10px] font-mono tracking-widest text-slate-600 uppercase">
                                                        Sinal Ausente
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Imagem 2: Desperto */}
                                        <div
                                            className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl border bg-slate-950/60 transition-all duration-500 ${theme.mediaBorder}`}>
                                            {foto2Valida ? (
                                                <img
                                                    src={item.foto_desperto}
                                                    alt={item.nome_liberacao}
                                                    referrerPolicy="no-referrer"
                                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-900/40 p-2 text-center">
                                                    <span className="text-[10px] font-mono tracking-widest text-slate-600 uppercase">
                                                        Não Desperto
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* DADOS NOMINAIS */}
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h3 className="truncate text-xl font-black tracking-tight text-white">
                                                {item.usuario}
                                            </h3>
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <p className="truncate text-xs font-bold uppercase tracking-widest text-cyan-300">
                                                    {item.nome_liberacao}
                                                </p>
                                                {item.raca && (
                                                    <span className="text-[9px] text-slate-500 uppercase tracking-wider font-mono">
                                                        • {item.raca}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <span
                                            className={`shrink-0 rounded-md border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${theme.chip}`}>
                                            {item.tipo_despertar}
                                        </span>
                                    </div>

                                    {/* CONTEÚDO TÉCNICO */}
                                    <dl className="mt-4 flex-1 space-y-3 text-xs text-slate-300">
                                        <div>
                                            <dt className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">
                                                Propriedades Espirituais
                                            </dt>
                                            <dd className="mt-1 rounded-xl border border-white/5 bg-slate-900/40 px-3 py-2.5 leading-5 text-slate-200">
                                                {item.habilidade_suprema}
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">
                                                Comando de Liberação
                                            </dt>
                                            <dd
                                                className={`mt-1 rounded-xl border border-white/5 bg-slate-900/40 px-3 py-2 ${item.comando_ativacao.includes('Não se tem') ? 'text-slate-500 italic' : 'text-slate-100 font-mono text-[11px]'}`}>
                                                {item.comando_ativacao || 'Sem comando registrado.'}
                                            </dd>
                                        </div>
                                    </dl>

                                    {/* RODAPÉ */}
                                    <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 text-[9px] uppercase tracking-widest text-slate-500">
                                        <span>Dossiê Verificado</span>
                                        <span>
                                            {item.created_at
                                                ? new Date(item.created_at).toLocaleDateString(
                                                      'pt-BR',
                                                  )
                                                : '—'}
                                        </span>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </section>
            </div>
        </main>
    );
}

export default App;
