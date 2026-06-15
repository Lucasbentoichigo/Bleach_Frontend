import { supabase } from './supabaseClient';

const TABELA = 'liberacoes_almas';

/**
 * 1. CREATE (Criar / Inserir)
 * Onde usar: No evento de 'submit' do seu formulário de "Forjar Nova Alma".
 */
export const criarPersonagem = async (novoPersonagem) => {
    try {
        const { data, error } = await supabase
            .from(TABELA)
            .insert([novoPersonagem]) // Espera um objeto com as colunas do banco
            .select(); // Retorna o personagem criado (opcional, bom para atualizar o estado)

        if (error) throw error;
        return { data, success: true };
    } catch (error) {
        console.error('Erro ao selar personagem:', error.message);
        return { error, success: false };
    }
};

/**
 * 2. READ (Ler / Buscar)
 * Onde usar: No 'useEffect' da sua página principal para listar todos os cards na tela.
 */
export const buscarPersonagens = async (filtroRaca = 'Todos') => {
    try {
        let query = supabase.from(TABELA).select('*');

        // Se o usuário escolher uma raça específica no filtro, aplicamos o filtro na busca
        if (filtroRaca !== 'Todos') {
            query = query.eq('raca', filtroRaca);
        }

        // Ordena por id para os personagens novos não ficarem pulando de posição
        const { data, error } = await query.order('id', { ascending: true });

        if (error) throw error;
        return { data, success: true };
    } catch (error) {
        console.error('Erro ao buscar personagens:', error.message);
        return { error, success: false };
    }
};

/**
 * 3. UPDATE (Atualizar / Editar)
 * Onde usar: Em um botão de "Editar" no card. Abre um formulário preenchido e edita os dados.
 */
export const atualizarPersonagem = async (id, dadosAtualizados) => {
    try {
        const { data, error } = await supabase
            .from(TABELA)
            .update(dadosAtualizados)
            .eq('id', id) // Trava a alteração apenas no personagem com o ID correspondente
            .select();

        if (error) throw error;
        return { data, success: true };
    } catch (error) {
        console.error('Erro ao atualizar personagem:', error.message);
        return { error, success: false };
    }
};

/**
 * 4. DELETE (Deletar / Apagar)
 * Onde usar: Em um botão de "Excluir" (geralmente com ícone de lixeira) no canto do card.
 */
export const deletarPersonagem = async (id) => {
    try {
        const { error } = await supabase.from(TABELA).delete().eq('id', id); // Deleta estritamente o ID selecionado

        if (error) throw error;
        return { success: true };
    } catch (error) {
        console.error('Erro ao banir personagem:', error.message);
        return { error, success: false };
    }
};
