// Dispara a consulta assíncrona assim que a página de relatório carrega
window.addEventListener("DOMContentLoaded", () => {
  consultarVeiculosAjax();
});

function consultarVeiculosAjax() {
  // 1. Cria o objeto AJAX
  const ajax = new XMLHttpRequest();

  // 2. Define método, arquivo PHP no servidor e comunicação assíncrona (true)
  ajax.open("GET", "php/listar-veiculos.php", true);

  // 3. Trata o retorno quando a requisição for concluída
  ajax.onload = function () {
    const areaTabela = document.getElementById("area-tabela");

    if (ajax.status >= 200 && ajax.status < 300) {
      renderizarTabelaVeiculos(ajax.responseText, areaTabela);
    } else {
      areaTabela.innerHTML = `<p>Erro ao consultar veículos (HTTP ${ajax.status}).</p>`;
    }
  };

  ajax.onerror = function () {
    document.getElementById("area-tabela").innerHTML =
      "<p>Falha de comunicação com o servidor.</p>";
  };

  // 4. Envia a requisição
  ajax.send();
}

function renderizarTabelaVeiculos(respostaTexto, container) {
  let veiculos;

  try {
    veiculos = JSON.parse(respostaTexto);
  } catch (erro) {
    container.innerHTML = "<p>Resposta inválida do servidor.</p>";
    return;
  }

  if (!Array.isArray(veiculos) || veiculos.length === 0) {
    container.innerHTML = "<p>Nenhum veículo cadastrado até o momento.</p>";
    return;
  }

  const colunas = Object.keys(veiculos[0]);
  let html = "<table><thead><tr>";

  for (const coluna of colunas) {
    html += `<th>${escaparHtml(coluna)}</th>`;
  }
  html += "</tr></thead><tbody>";

  for (const veiculo of veiculos) {
    html += "<tr>";
    for (const coluna of colunas) {
      html += `<td>${escaparHtml(veiculo[coluna] ?? "")}</td>`;
    }
    html += "</tr>";
  }

  html += "</tbody></table>";
  container.innerHTML = html;
}

function escaparHtml(valor) {
  return String(valor)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
