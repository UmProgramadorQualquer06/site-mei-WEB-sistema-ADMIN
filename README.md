*DESCRIÇÃO:*
- O sistema reúne as informações fornecidas pelo usuário e gera um trecho de código HTML com base nesses dados.
- Importante: o código HTML gerado não é inserido automaticamente no site. Após a geração, o usuário precisa copiar o código e adicioná-lo manualmente aos arquivos do site principal.
- O sistema é frontend puro.
 
  *COMO CONFIGURAR E RODA LOCALMENTE:*
  - EXECUTANDO O SISTEMA ADMIN_CSImportss:
    - Para executar o sistema, você pode criar uma segunda pasta no seu computador, com o nome ADMIN (ou outro nome de sua preferência). Essa pasta deve ficar separada da pasta site-mei. Baixe os arquivos da pasta ADMIN_CSImportss deste repositório e coloque-os dentro da pasta ADMIN, mantendo a estrutura original dos arquivos. Alternativamente, você pode utilizar a pasta onde o sistema ADMIN já está localizado. 
    - Abra uma nova janela do Visual Studio Code em Arquivo > Nova Janela. Na nova janela, acesse Arquivo > Abrir Pasta e selecione a pasta ADMIN (ou ADMIN_CSImportss). Localize o arquivo admin.html, clique nele com o botão direito do mouse e selecione Open with Live Server. O navegador será aberto. A partir daí, basta seguir as instruções apresentadas pela própria página do sistema.

*Observações importantes*
- O site principal e o sistema ADMIN_CSImportss devem ser executados a partir de pastas independentes. Não coloque os arquivos do ADMIN_CSImportss dentro da pasta site-mei, pois isso pode provocar conflitos e erros durante a execução.
- O projeto não utiliza nenhum sistema de banco de dados.
- O projeto não possui sistema de autenticação ou proteção por senha.
- Os arquivos do sistema ADMIN_CSImportss não foram colocados no repositório do site principal, pois geraria conflito entre os dois sistemas. O repositório do código do site é conectado ao Vercel, se ambos sistemas estiverem no mesmo repositório, o site não funcionaria, por isso, o sistema ADMIN foi enviado de forma separada.
 
*Links:* 
- Link do site: https://site-mei-web.vercel.app
