import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ManualSection {
  id: string;
  icon: string;
  title: string;
  items: ManualItem[];
}

interface ManualItem {
  title: string;
  desc: string;
  tips?: string[];
}

@Component({
  selector: 'app-manual',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './manual.component.html',
  styleUrl: './manual.component.scss'
})
export class ManualComponent {
  activeSection: string | null = null;

  sections: ManualSection[] = [
    {
      id: 'filmes',
      icon: '🎬',
      title: 'Filmes',
      items: [
        {
          title: 'Explorar Filmes',
          desc: 'A tela inicial de Filmes exibe um banner hero com os filmes em tendência, que troca automaticamente a cada 5 segundos. Clique nos pontos indicadores para navegar entre eles manualmente.',
          tips: [
            'Use a barra de pesquisa para buscar qualquer filme por título — a pesquisa é feita automaticamente enquanto você digita.',
            'Nos resultados da pesquisa, clique em "Carregar Mais" para ver mais filmes sem sair da página.',
            'Clique em qualquer filme para ver todos os seus detalhes.',
            'Ao clicar em um filme e depois pressionar "← Voltar" no detalhe, você retorna exatamente ao mesmo ponto — com o scroll, a pesquisa e os resultados preservados.'
          ]
        },
        {
          title: 'Populares, Mais Votados e Em Cartaz',
          desc: 'Listas curadas de filmes separadas por categoria. Cada lista exibe os filmes em grade com poster, nota e status da sua coleção.',
          tips: [
            'Clique em "Carregar Mais" para adicionar mais filmes à lista sem recarregar a página.',
            'Ao clicar em um filme e depois pressionar "← Voltar" no detalhe, a lista estará exatamente onde você parou — com os mesmos filmes carregados e na mesma posição de scroll.'
          ]
        },
        {
          title: 'Detalhe do Filme',
          desc: 'Página completa com todas as informações do filme: sinopse, elenco, diretor, roteiristas, Oscars ganhos, fotos, trailer, onde assistir no Brasil e filmes similares.',
          tips: [
            'Marque o filme como "Quero Ver" ou "Vi" usando os botões de status.',
            'Para remover o filme da sua lista, clique novamente no status ativo — ele será desmarcado.',
            'Após marcar como "Vi", avalie o filme com 👍 Gostei, 😐 Mais ou Menos ou 👎 Não Gostei. Clique na mesma avaliação novamente para removê-la.',
            'O elenco exibe inicialmente 6 atores. Clique em "Ver mais" para expandir até 15.',
            'Clique em "Assistir Trailer" para abrir o trailer do YouTube diretamente na página.',
            'Veja onde o filme está disponível para streaming, aluguel ou compra no Brasil.',
            'Deixe comentários com texto, emojis e GIFs. Você pode editar ou apagar seus próprios comentários.',
            'Clique no nome de um ator ou membro da equipe para ver o perfil completo dessa pessoa.',
            'Use o botão "← Voltar" para retornar à tela anterior.'
          ]
        },
        {
          title: 'Oscars do Filme',
          desc: 'Nos detalhes do filme, abaixo de Produção, a seção OSCARS mostra as categorias ganhas encontradas na base histórica, com edições até 2026. Seu título aparece em dourado e letras maiúsculas, no mesmo estilo de Produção.',
          tips: [
            'O selo 🏆 Oscar aparece ao lado da nota nos cartazes, inclusive nas pesquisas, e antes da palavra Filme, no canto direito da linha do título nos cards da página do ator. Os rótulos Filme e Série ficam alinhados à direita. Indica uma vitória do filme em qualquer categoria, não necessariamente do ator.',
            'Na filmografia, use Todos ou Filmes com Oscar, acima das abas, para filtrar a lista. Filmes com Oscar mostra apenas filmes vencedores da aba selecionada e oculta as séries. Aguarde a consulta terminar; os resultados aparecem aos poucos. As contagens das abas representam o total de créditos. O filtro e a ordenação são preservados ao abrir um filme e voltar.',
            'O selo carrega ao visualizar o card. Séries não recebem esse selo. A ausência do selo pode indicar falta de registros ou falha de consulta. Abra os detalhes do filme para consultar as categorias.',
            'Cada categoria mostra o ano da cerimônia e o número da edição. O número ao lado de Oscars indica quantas categorias ganhas foram encontradas.',
            'Clique em uma categoria para ver os filmes e as pessoas indicadas na mesma edição. Clique novamente para recolher a lista.',
            'Os vencedores aparecem com o destaque 🏆 Vencedor. O filme que você está consultando recebe uma borda dourada.',
            'Os filmes aparecem no formato "Título no Brasil (Título original)" quando esses nomes estão disponíveis. Eles podem levar alguns instantes para carregar ao abrir a categoria.',
            'Clique no título de um filme entre os indicados para abrir seus detalhes no Flix. O link aparece quando o filme é identificado; títulos sem identificação disponível permanecem como texto.',
            'Se os títulos não estiverem disponíveis, o nome registrado na base histórica será mantido.',
            'Uma mesma categoria pode incluir mais de uma pessoa indicada pelo mesmo filme. Em caso de empate, todos os vencedores são destacados.',
            'Prêmios especiais ou honorários associados ao filme também podem aparecer, mesmo sem outros indicados registrados.',
            'Use "Ver edição no site da Academia" para consultar a cerimônia. O link "Oscar Data" identifica a fonte da base histórica.',
            'A mensagem de nenhuma vitória encontrada se refere aos registros disponíveis até a edição indicada; a base pode ter informações incompletas.',
            'Se houver erro ao carregar os Oscars, clique em "Tentar novamente". Filmes sem identificação disponível mostram a mensagem de premiações indisponíveis.'
          ]
        },
        {
          title: 'Minha Lista de Filmes',
          desc: 'Todos os filmes que você marcou como "Vi" ou "Quero Ver" aparecem aqui organizados.',
          tips: [
            'Filtre a lista por status: Todos, Vi ou Quero Ver.',
            'Ordene por título (A–Z ou Z–A) ou por ano de lançamento.',
            'Clique no filme para ver o detalhe.',
            'Clique no ícone de lixeira para remover o filme da sua lista.'
          ]
        },
        {
          title: 'Agenda de Filmes',
          desc: 'Visualize todos os filmes que você quer ver organizados por data de lançamento. Acesse pelo link "Agenda" na seção Filmes da navbar.',
          tips: [
            'Apenas filmes marcados como "Quero Ver" aparecem na agenda.',
            'Os filmes são agrupados automaticamente em: Disponível, Esta Semana, Este Mês, Em Breve, Lançamentos Anteriores e Sem Data.',
            'O grupo "Disponível" exibe apenas filmes lançados no mês corrente ou no mês anterior, ordenados do mais recente para o mais antigo.',
            'O grupo "Lançamentos Anteriores" reúne filmes lançados há mais de dois meses que ainda estão na sua lista de "Quero Ver", também ordenados do mais recente para o mais antigo.',
            'Os grupos de datas futuras (Esta Semana, Este Mês, Em Breve) são ordenados do lançamento mais próximo para o mais distante.',
            'Cada card exibe o título, ano, nota, duração e a data exata de lançamento formatada em português.',
            'A etiqueta de tempo (ex: "Em 5 dias", "Amanhã", "Há 3 dias") é calculada automaticamente a partir da data de hoje.',
            'Clique em qualquer card para abrir o detalhe completo do filme.'
          ]
        },
        {
          title: 'Estatísticas de Filmes',
          desc: 'Painel com métricas do seu histórico de filmes assistidos: total de horas na tela, quantidades por avaliação e lista detalhada.',
          tips: [
            'Veja o total de tempo gasto assistindo filmes convertido em horas e minutos.',
            'O painel exibe o tempo assistido separado por avaliação: Gostei, Mais ou Menos e Não Gostei.',
            'Filtre a lista de filmes por avaliação: Gostei, Mais ou Menos, Não Gostei ou Sem Avaliação.',
            'Ordene os filmes por título (A–Z ou Z–A) ou por ano de lançamento dentro de cada filtro.',
            'Clique em um filme da lista para ir diretamente ao seu detalhe.'
          ]
        }
      ]
    },
    {
      id: 'series',
      icon: '📺',
      title: 'Séries',
      items: [
        {
          title: 'Explorar Séries',
          desc: 'Banner hero com as séries em tendência, que troca automaticamente a cada 5 segundos. Barra de pesquisa em tempo real para buscar qualquer série.',
          tips: [
            'As séries que já estão na sua lista aparecem com um badge de status (Assistindo, Concluída, Quero Ver).',
            'Pesquise qualquer série pelo título — os resultados aparecem automaticamente enquanto você digita.',
            'Ao clicar em uma série e depois pressionar "← Voltar" no detalhe, você retorna exatamente ao mesmo ponto — com o scroll, a pesquisa e os resultados preservados.'
          ]
        },
        {
          title: 'Populares e Mais Votadas',
          desc: 'Listas de séries por categoria com grade de posters, notas e badges de status da sua coleção.',
          tips: [
            'Clique em "Carregar Mais" para carregar mais séries na mesma lista.',
            'Ao clicar em uma série e depois pressionar "← Voltar" no detalhe, você retorna exatamente ao mesmo ponto da lista — com todos os itens carregados e o scroll no mesmo lugar.'
          ]
        },
        {
          title: 'Detalhe da Série',
          desc: 'Página completa da série com sinopse, elenco, fotos, trailer, onde assistir e todas as temporadas com progresso de episódios.',
          tips: [
            'Marque a série como "Quero Ver", "Assistindo" ou "Concluída".',
            'Para remover a série da sua lista, clique novamente no status ativo — ela será removida junto com todos os episódios marcados.',
            'Cada temporada exibe uma barra de progresso mostrando quantos episódios você já assistiu.',
            'Clique em uma temporada para abrir o detalhe completo com todos os episódios.',
            'Use o botão de check na temporada para marcar todos os episódios como assistidos de uma vez. Clique novamente para desmarcar a temporada inteira.',
            'Quando todos os episódios de uma temporada estão assistidos, aparecem dois botões: "↩ Ver novamente" (incrementa o contador de todos os episódios) e 🗑 (desmarca toda a temporada).',
            'Se a série ainda não estiver na sua lista e você marcar uma temporada inteira como assistida, ela é adicionada automaticamente com o status "Assistindo".',
            'O elenco exibe inicialmente 6 atores. Clique em "Ver mais" para expandir até 15.',
            'Veja onde a série está disponível no Brasil para streaming, aluguel ou compra.',
            'Clique em "← Voltar" para retornar à lista ou à tela anterior.'
          ]
        },
        {
          title: 'Detalhe da Temporada',
          desc: 'Lista todos os episódios de uma temporada com datas de exibição, sinopse e opção de marcar como assistido.',
          tips: [
            'Clique no botão de check em cada episódio para marcá-lo como assistido ou não assistido.',
            'Quando um episódio está marcado como assistido, aparece um contador (×N) com botões − e + para registrar quantas vezes você já o assistiu.',
            'Quando todos os episódios estão assistidos, o botão "Marcar todos" vira "↩ Ver novamente" — clique para incrementar o contador de todos os episódios da temporada de uma vez.',
            'Clique no título ou na imagem de um episódio para abrir o modal com todos os detalhes.',
            'Se a série ainda não estiver na sua lista e você marcar qualquer episódio como assistido, ela é adicionada automaticamente com o status "Assistindo".'
          ]
        },
        {
          title: 'Modal do Episódio',
          desc: 'Abre ao clicar em um episódio na tela da temporada. Exibe detalhes completos: elenco, diretor, roteiristas, fotos de cena e comentários.',
          tips: [
            'Marque o episódio como assistido direto pelo modal.',
            'Deixe comentários com texto, emojis e GIFs sobre o episódio.',
            'Você pode editar ou excluir seus comentários.',
            'Clique fora do modal ou no botão X para fechar.'
          ]
        },
        {
          title: 'Minha Lista de Séries',
          desc: 'Todas as séries da sua coleção, organizadas com status e número de temporadas.',
          tips: [
            'Filtre por status: Todas, Assistindo, Concluída ou Quero Ver.',
            'Ordene por título ou ano de estreia.',
            'Clique na série para abrir o detalhe completo.',
            'Ao remover uma série da lista, todos os episódios marcados como assistidos também são excluídos permanentemente.'
          ]
        },
        {
          title: 'Agenda de Séries',
          desc: 'Acompanhe os próximos episódios das séries que você assiste ou quer ver, organizados por data de exibição. Acesse pelo link "Agenda" na seção Séries da navbar.',
          tips: [
            'Apenas séries com status "Assistindo" ou "Quero Ver" aparecem na agenda.',
            'Para cada série, o aplicativo consulta o TMDB para obter o próximo episódio agendado.',
            'Os episódios são agrupados em: Hoje, Esta Semana, Próxima Semana, Em Breve, Aguardando Data e Quero Ver.',
            'O grupo "Aguardando Data" reúne séries em andamento cujo próximo episódio ainda não tem data confirmada.',
            'O grupo "Quero Ver" exibe séries que você quer assistir mas que não têm próximo episódio agendado (ex.: séries finalizadas ou canceladas).',
            'Cada card exibe o código do episódio (ex: S02E05), o nome do episódio, a data formatada em português e a etiqueta de tempo ("Hoje!", "Amanhã", "Em X dias").',
            'Quando disponível, uma miniatura da cena do episódio é exibida no canto do card.',
            'Clique em qualquer card para abrir o detalhe completo da série.'
          ]
        },
        {
          title: 'Estatísticas de Séries',
          desc: 'Painel com o total de episódios assistidos, tempo acumulado e progresso por série.',
          tips: [
            'Veja o total de horas assistidas em séries e o total de episódios.',
            'O painel exibe contagens separadas por status: Assistindo, Concluída e Quero Ver.',
            'Filtre a lista por status para focar em séries que está assistindo, já concluiu ou quer assistir.',
            'Ordene por título (A–Z ou Z–A) ou por ano de estreia dentro de cada filtro.',
            'Ao clicar em uma série e depois voltar, o filtro, a ordenação e o scroll são preservados exatamente como estavam.',
            'Clique em uma série para ir diretamente ao seu detalhe.'
          ]
        }
      ]
    },
    {
      id: 'buscar',
      icon: '🔍',
      title: 'Busca Unificada',
      items: [
        {
          title: 'Buscar Filmes e Séries',
          desc: 'Pesquise filmes e séries ao mesmo tempo em uma única tela, acessível pelo link "🔍 Buscar" na navbar.',
          tips: [
            'Digite o nome do título — os resultados aparecem automaticamente enquanto você digita.',
            'Use os filtros "Todos", "🎬 Filmes" ou "📺 Séries" para refinar os resultados sem fazer uma nova busca.',
            'Cada card exibe um badge indicando se é filme (🎬) ou série (📺).',
            'Clique em "Carregar Mais" para ver mais resultados.',
            'Ao clicar em um título e depois pressionar "← Voltar" no detalhe, a busca, o filtro e o scroll são preservados exatamente como estavam.'
          ]
        }
      ]
    },
    {
      id: 'pessoas',
      icon: '🎭',
      title: 'Pessoas',
      items: [
        {
          title: 'Buscar Pessoas',
          desc: 'Pesquise atores, diretores, roteiristas, produtores e demais profissionais do cinema e da televisão.',
          tips: [
            'Digite o nome da pessoa na barra de pesquisa — os resultados aparecem automaticamente.',
            'Filtre os resultados por departamento: Ator/Atriz, Diretor, Roteirista ou Produtor.',
            'Clique em "Carregar Mais" para ver mais resultados.',
            'Ao clicar em uma pessoa e voltar, sua pesquisa e os resultados são preservados exatamente como estavam.'
          ]
        },
        {
          title: 'Perfil da Pessoa',
          desc: 'Página completa com biografia, data de nascimento, local de nascimento e toda a filmografia do profissional.',
          tips: [
            'Veja os filmes e séries em que a pessoa participou, com poster e ano.',
            'Clique em qualquer título da filmografia para ir diretamente ao detalhe do filme ou da série.',
            'Use Todos os tipos, Filmes ou Séries para filtrar a filmografia em qualquer aba. A escolha fica salva ao abrir um título e voltar. As contagens das abas mostram o total sem filtros.',
            'Selecionar Séries desativa e oculta o filtro de Oscar. Ele volta em Todos ao selecionar Filmes ou Todos os tipos.',
            'Use "← Voltar" para retornar à busca de pessoas.'
          ]
        }
      ]
    },
    {
      id: 'navegacao',
      icon: '🧭',
      title: 'Navegação',
      items: [
        {
          title: 'Menu Desktop',
          desc: 'No computador, a barra de navegação no topo exibe os módulos organizados por seção. Os grupos Filmes e Séries se alternam: apenas um fica visível por vez.',
          tips: [
            'Por padrão, o grupo Filmes fica visível com os links: Explorar, Populares, Mais Votados, Em Cartaz, Minha Lista, Agenda e Estatísticas.',
            'No cabeçalho do grupo aparece "FILMES · séries ›". Clique em "séries ›" para ocultar Filmes, exibir o grupo Séries e navegar para a tela de Explorar Séries.',
            'Com o grupo Séries visível, o cabeçalho exibe "‹ filmes · SÉRIES". Clique em "‹ filmes" para voltar ao grupo Filmes e navegar para a tela de Explorar Filmes.',
            'O grupo Séries contém: Explorar, Populares, Mais Votadas, Minha Lista, Agenda e Estatísticas.',
            'Os botões "Minha Lista", "Agenda" e "Estatísticas" têm estilo visual diferenciado (pills) para fácil identificação.',
            'Os links ativos ficam destacados em dourado.',
            'Seu e-mail aparece no canto direito, dividido em usuário e domínio.',
            'Clique em "Sair" para encerrar a sessão.'
          ]
        },
        {
          title: 'Menu Mobile',
          desc: 'Em telas menores, a navegação é acessada pelo botão de menu (☰) no canto superior direito, que abre um painel lateral.',
          tips: [
            'O painel lateral exibe seu avatar com a inicial do e-mail, nome de usuário e domínio.',
            'Todos os itens de navegação ficam organizados em seções com ícones, incluindo os links de Agenda (🎬 para Filmes, 📅 para Séries).',
            'Toque fora do painel ou no botão X para fechá-lo.',
            'O botão "Sair" fica ao fundo do painel.'
          ]
        }
      ]
    }
  ];

  toggle(id: string): void {
    this.activeSection = this.activeSection === id ? null : id;
  }

  scrollTo(id: string): void {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.activeSection = id;
  }
}
