import { INSTITUICAO, type DocumentoLegal } from './documentosLegais'

export const TERMOS_USO: DocumentoLegal = {
  titulo: 'Termos de Uso',
  atualizadoEm: '12/12/2026',
  introducao: `Estes termos definem as regras de uso do ${INSTITUICAO.sistema}, sistema de gestão de atendimentos veterinários do ${INSTITUICAO.nome}. Ao criar uma conta, você declara que leu e concorda com estes termos e com a Política de Privacidade.`,
  secoes: [
    {
      titulo: '1. Quem pode usar',
      itens: [
        'médicos-veterinários com CRMV ativo vinculados ao hospital veterinário ou ao curso de Medicina Veterinária;',
        'estudantes do Ifes, identificados pela matrícula, em atividades de ensino e extensão;',
        'toda conta só é liberada depois da aprovação do administrador do sistema.',
      ],
    },
    {
      titulo: '2. Sua conta',
      itens: [
        'a conta é pessoal e intransferível; não compartilhe sua senha nem use a conta de outra pessoa;',
        'mantenha nome, e-mail, CRMV ou matrícula corretos e atualizados;',
        'tudo o que é feito no sistema fica registrado com o nome de quem fez.',
      ],
    },
    {
      titulo: '3. Responsabilidades de cada perfil',
      itens: [
        'o veterinário é o responsável técnico pelos atendimentos, diagnósticos, condutas e receitas que registra, aprova ou assina;',
        'o estudante registra atendimentos sempre sob a supervisão e a autorização de um professor, e não emite receitas sozinho;',
        'informações já finalizadas não são apagadas: correções são feitas por retificação, e a versão anterior continua visível.',
      ],
    },
    {
      titulo: '4. Sigilo e uso dos dados',
      itens: [
        'os dados de responsáveis, animais e atendimentos são confidenciais e devem ser usados apenas para o atendimento e para as atividades de ensino;',
        'é proibido copiar, divulgar ou exportar dados para outros fins, inclusive em redes sociais, sem autorização;',
        'em trabalhos acadêmicos, use apenas dados anonimizados e com autorização dos professores responsáveis;',
        'o sigilo segue o Código de Ética do Médico-Veterinário e a LGPD.',
      ],
    },
    {
      titulo: '5. Receitas e documentos',
      paragrafos: [
        'As receitas são emitidas pelo veterinário responsável. A assinatura digital é feita no assinador oficial do gov.br, fora do sistema. Receitas de medicamentos sujeitos a controle especial exigem certificado digital ICP-Brasil, conforme as normas vigentes.',
      ],
    },
    {
      titulo: '6. Condutas proibidas',
      itens: [
        'registrar informações falsas ou atendimentos que não aconteceram;',
        'tentar acessar dados ou funções que não correspondem ao seu perfil;',
        'usar o sistema para fins pessoais, comerciais ou alheios ao hospital veterinário.',
      ],
    },
    {
      titulo: '7. Suspensão da conta',
      paragrafos: [
        'O administrador pode suspender ou remover contas que descumprirem estes termos, de pessoas que deixaram o vínculo com o Ifes ou a pedido do próprio usuário. Os registros clínicos feitos pela conta continuam no prontuário.',
      ],
    },
    {
      titulo: '8. Disponibilidade',
      paragrafos: [
        'O sistema é mantido para fins de ensino e extensão e pode ficar indisponível para manutenção ou por falhas técnicas. Os dados clínicos devem ser conferidos pelo veterinário responsável antes de decisões importantes.',
      ],
    },
    {
      titulo: '9. Alterações e contato',
      paragrafos: [
        `Estes termos podem ser atualizados, com a data da última versão no início da página. Dúvidas e pedidos: ${INSTITUICAO.contatoSistema}, ou pela Ouvidoria do Ifes: ${INSTITUICAO.contatoOuvidoria}.`,
      ],
    },
  ],
}
