# Sistema Norteador - Desenvolvimento Web III

Este repositorio reune as atividades praticas do **Sistema Norteador** desenvolvidas no Curso Tecnico em Informatica para Internet (IFSC).

## Funcionalidades Implementadas

- Atualizacao do `home.html` com o link **Listar dados de veiculos**.
- Criacao da pagina `listar-veiculos.html` para exibir o relatorio em tabela.
- Comunicacao assincrona via `XMLHttpRequest` em `manipula-ajax.js`.
- Consulta ao banco MySQL em `php/listar-veiculos.php`, reaproveitando as includes de conexao e a variavel `$tabelaVeiculo`.
- Estilizacao da tabela de relatorio em `css/estilos-veiculos.css`.
- Aplicacao React criada com Vite em `react-veiculos/`, com validacao em tempo real (`useState` e `onChange`), habilitacao do botao **Salvar** (`useEffect`) e exibicao de requisicao `POST` simulada em JSON.

## Estrutura do Repositorio

- `home.html` - Pagina inicial com o menu do sistema.
- `listar-veiculos.html` - Pagina de listagem dos veiculos cadastrados.
- `manipula-ajax.js` - Script da requisicao AJAX e renderizacao da tabela.
- `css/estilos-veiculos.css` - Estilos da tabela de veiculos.
- `php/listar-veiculos.php` - Consulta no MySQL com retorno em JSON.
- `react-veiculos/` - Formulario React de cadastro de veiculos.

## Como Executar

### Consulta AJAX e PHP

Com servidor PHP e MySQL ativos na raiz do projeto:

```bash
php -S 0.0.0.0:8000
```
