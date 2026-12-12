import { INSTITUICAO, type DocumentoLegal } from './documentosLegais'

export const POLITICA_PRIVACIDADE: DocumentoLegal = {
  titulo: 'Política de Privacidade',
  atualizadoEm: '12/12/2026',
  introducao: `Esta política explica quais dados pessoais o ${INSTITUICAO.sistema} trata, para quê, com quem são compartilhados e como exercer os seus direitos, conforme a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018, LGPD).`,
  secoes: [
    {
      titulo: '1. Quem é o responsável pelos dados',
      paragrafos: [
        `O ${INSTITUICAO.sistema} é o sistema de gestão de atendimentos veterinários do ${INSTITUICAO.nome}, usado pelo ${INSTITUICAO.setor}. O Ifes é o controlador dos dados pessoais tratados no sistema.`,
      ],
    },
    {
      titulo: '2. Quais dados são tratados',
      paragrafos: ['De quem usa o sistema (veterinários e estudantes):'],
      itens: [
        'nome, e-mail e senha (a senha é guardada criptografada e ninguém da equipe tem acesso a ela);',
        'CRMV, no caso de veterinários, e matrícula no Ifes, no caso de estudantes;',
        'perfil de acesso, situação da conta e registros de quem criou, alterou ou aprovou cada informação.',
      ],
    },
    {
      titulo: '',
      paragrafos: ['Dos responsáveis pelos animais atendidos:'],
      itens: [
        'nome, CPF ou CNPJ, telefone, e-mail e endereço, quando informados no cadastro;',
        'no caso de instituições, o nome da pessoa de contato.',
      ],
    },
    {
      titulo: '',
      paragrafos: [
        'Dos animais: dados de identificação, agendamentos, atendimentos, exames, laudos, receitas e registros de óbito. Esses dados não são pessoais, mas ficam ligados ao responsável.',
      ],
    },
    {
      titulo: '3. Para que os dados são usados',
      itens: [
        'registrar e acompanhar os atendimentos do hospital veterinário e o prontuário de cada animal;',
        'emitir receitas e entrar em contato com o responsável sobre o atendimento;',
        'controlar quem pode acessar o sistema e a supervisão dos estudantes pelos professores;',
        'manter o histórico de alterações, para segurança e auditoria;',
        'apoiar as atividades de ensino e extensão do curso de Medicina Veterinária.',
      ],
    },
    {
      titulo: '4. Base legal',
      paragrafos: [
        'O tratamento é feito para o cumprimento das atribuições de ensino, pesquisa e extensão do Ifes como instituição pública (art. 7º, inciso III, e art. 23 da LGPD) e para a execução do serviço veterinário solicitado pelo responsável pelo animal (art. 7º, inciso V). Quem cria uma conta também concorda com os Termos de Uso e com esta política.',
      ],
    },
    {
      titulo: '5. Quem tem acesso',
      itens: [
        'somente usuários cadastrados e aprovados pelo administrador do sistema;',
        'estudantes veem o prontuário dos animais e editam apenas os atendimentos em que participam, com autorização de um professor;',
        'os dados não são vendidos nem usados para propaganda.',
      ],
    },
    {
      titulo: '6. Onde os dados ficam guardados',
      paragrafos: [
        'O banco de dados fica no Supabase, em servidores na região de São Paulo (Brasil). O site é publicado pela Vercel, que pode entregar as páginas a partir de servidores fora do Brasil; os dados do banco não ficam guardados por ela.',
      ],
    },
    {
      titulo: '7. Por quanto tempo',
      paragrafos: [
        'Os registros clínicos e o prontuário são mantidos pelo prazo exigido pelas normas do Conselho Federal de Medicina Veterinária e pela legislação aplicável ao Ifes. Os dados da conta de um usuário são mantidos enquanto a conta existir e pelo tempo necessário para preservar o histórico dos atendimentos de que ele participou.',
      ],
    },
    {
      titulo: '8. Cookies e armazenamento no navegador',
      paragrafos: [
        'O sistema não usa cookies de publicidade nem ferramentas de rastreamento ou estatística de terceiros. Ele guarda no navegador apenas o necessário para funcionar: a sessão de login e a preferência de período escolhida nos filtros. Por isso não há um aviso de cookies para aceitar.',
      ],
    },
    {
      titulo: '9. Segurança',
      itens: [
        'acesso aos dados controlado por perfil, direto no banco de dados;',
        'senhas criptografadas e confirmação de e-mail no cadastro;',
        'registro de quem criou, alterou ou apagou cada informação.',
      ],
    },
    {
      titulo: '10. Seus direitos',
      paragrafos: [
        'Você pode pedir a confirmação de que seus dados são tratados, o acesso, a correção, a anonimização ou a exclusão do que não for mais necessário, informações sobre compartilhamento e a exclusão da sua conta (art. 18 da LGPD). Registros clínicos podem ter de ser mantidos por obrigação legal mesmo após o pedido.',
      ],
    },
    {
      titulo: '11. Contato',
      itens: [
        `Responsável pelo sistema: ${INSTITUICAO.contatoSistema}`,
        `Encarregado pelo tratamento de dados pessoais do Ifes: ${INSTITUICAO.contatoEncarregado}`,
        `Ouvidoria do Ifes, para pedidos sobre os seus dados: ${INSTITUICAO.contatoOuvidoria}`,
      ],
    },
    {
      titulo: '12. Alterações',
      paragrafos: [
        'Esta política pode ser atualizada. A data da última atualização fica no início da página, e mudanças importantes serão avisadas no sistema.',
      ],
    },
  ],
}
