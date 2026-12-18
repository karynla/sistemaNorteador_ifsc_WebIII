# Sistema Norteador - Desenvolvimento Web III

Este repositório reúne as atividades práticas **Mão na Massa 1** e **Mão na Massa 2** do **Sistema Norteador**, desenvolvidas no Curso Técnico em Informática para Internet (IFSC).

## Objetivos do Projeto

### Parte 1 - Consulta Assíncrona (HTML, AJAX, PHP e MySQL)

- Atualização do `home.html` com o link **Listar dados de veículos**.
- Criação da página `listar-veiculos.html` para exibir o relatório em tabela.
- Implementação de comunicação assíncrona via `XMLHttpRequest` no arquivo `manipula-ajax.js`.
- Consulta ao banco MySQL em `php/listar-veiculos.php`, reaproveitando as _includes_ de conexão e a variável `$tabelaVeiculo`.
- Estilização da tabela de veículos com `css/estilos-veiculos.css`.

### Parte 2 - Formulário de Cadastro de Veículos (React)

- Aplicação React criada com Vite na pasta `react-veiculos`.
- Validação dos campos em tempo real utilizando `useState` e `onChange`.
- Controle de habilitação do botão **Salvar** utilizando `useEffect`.
- Construção e exibição da requisição `POST` simulada em formato JSON (sem necessidade de backend real).

## Estrutura Principal

- `home.html` - Página inicial com o menu do sistema.
- `listar-veiculos.html` - Página de listagem dos veículos cadastrados.
- `manipula-ajax.js` - Script responsável pela requisição AJAX e renderização da tabela.
- `css/estilos-veiculos.css` - Folha de estilos da tabela de relatório.
- `php/listar-veiculos.php` - Script PHP que consulta os registros no MySQL e retorna JSON.
- `react-veiculos/` - Aplicação React com o formulário de cadastro de veículos.

## Como Executar

### Parte 1 (PHP + MySQL)

Com o servidor PHP e o MySQL ativos na raiz do projeto:

```bash
php -S 0.0.0.0:8000
```
