import { useState } from "react";
import "./App.css";

const ENDPOINT_REST = "https://api.sistemanorteador.local/veiculos";

export default function App() {
  const [placa, setPlaca] = useState("");
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [ano, setAno] = useState("");

  const [erros, setErros] = useState({});
  const [formularioValido, setFormularioValido] = useState(false);
  const [requisicaoSimulada, setRequisicaoSimulada] = useState(null);

  function validarCampos(dados) {
    const novosErros = {};
    const placaLimpa = dados.placa.trim().toUpperCase();

    // Aceita formato antigo (ABC1234) ou Mercosul (ABC1D23)
    if (!/^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/.test(placaLimpa)) {
      novosErros.placa = "Informe uma placa válida (ex.: ABC1234 ou ABC1D23).";
    }

    if (dados.marca.trim().length < 2) {
      novosErros.marca = "A marca deve ter pelo menos 2 caracteres.";
    }

    if (dados.modelo.trim().length < 2) {
      novosErros.modelo = "O modelo deve ter pelo menos 2 caracteres.";
    }

    const anoNum = Number(dados.ano);
    const anoAtual = new Date().getFullYear() + 1;
    if (!Number.isInteger(anoNum) || anoNum < 1950 || anoNum > anoAtual) {
      novosErros.ano = `Informe um ano entre 1950 e ${anoAtual}.`;
    }

    return novosErros;
  }

  // Valida os campos sempre que o estado muda via onChange
  function handleChange(campo, valor) {
    const proximoEstado = {
      placa: campo === "placa" ? valor.toUpperCase() : placa,
      marca: campo === "marca" ? valor : marca,
      modelo: campo === "modelo" ? valor : modelo,
      ano: campo === "ano" ? valor : ano,
    };

    if (campo === "placa") setPlaca(proximoEstado.placa);
    if (campo === "marca") setMarca(proximoEstado.marca);
    if (campo === "modelo") setModelo(proximoEstado.modelo);
    if (campo === "ano") setAno(proximoEstado.ano);

    const novosErros = validarCampos(proximoEstado);
    setErros(novosErros);
    setFormularioValido(Object.keys(novosErros).length === 0);
  }

  function handleSubmit(evento) {
    evento.preventDefault();
    if (!formularioValido) return;

    const payload = {
      placa: placa.trim().toUpperCase(),
      marca: marca.trim(),
      modelo: modelo.trim(),
      ano: Number(ano),
    };

    setRequisicaoSimulada({
      method: "POST",
      url: ENDPOINT_REST,
      headers: {
        "Content-Type": "application/json",
      },
      body: payload,
    });
  }

  return (
    <main className="container">
      <header className="topo">
        <h1>Sistema Norteador - bem-vindo!</h1>
        <p>Cadastro de veículos (simulação de requisição REST)</p>
      </header>

      <form onSubmit={handleSubmit} className="formulario" noValidate>
        <div className="campo">
          <label htmlFor="placa">Placa do veículo</label>
          <input
            id="placa"
            name="placa"
            type="text"
            value={placa}
            maxLength={7}
            placeholder="ABC1D23"
            onChange={(e) => handleChange("placa", e.target.value)}
          />
          {erros.placa && <span className="erro">{erros.placa}</span>}
        </div>

        <div className="campo">
          <label htmlFor="marca">Marca</label>
          <input
            id="marca"
            name="marca"
            type="text"
            value={marca}
            placeholder="Ex.: Fiat"
            onChange={(e) => handleChange("marca", e.target.value)}
          />
          {erros.marca && <span className="erro">{erros.marca}</span>}
        </div>

        <div className="campo">
          <label htmlFor="modelo">Modelo</label>
          <input
            id="modelo"
            name="modelo"
            type="text"
            value={modelo}
            placeholder="Ex.: Argo"
            onChange={(e) => handleChange("modelo", e.target.value)}
          />
          {erros.modelo && <span className="erro">{erros.modelo}</span>}
        </div>

        <div className="campo">
          <label htmlFor="ano">Ano</label>
          <input
            id="ano"
            name="ano"
            type="number"
            value={ano}
            placeholder="Ex.: 2023"
            onChange={(e) => handleChange("ano", e.target.value)}
          />
          {erros.ano && <span className="erro">{erros.ano}</span>}
        </div>

        <button type="submit" disabled={!formularioValido}>
          Salvar
        </button>
      </form>

      {requisicaoSimulada && (
        <section className="preview-post">
          <h2>Requisição POST simulada</h2>
          <pre>
            {`POST ${requisicaoSimulada.url}\nContent-Type: ${
              requisicaoSimulada.headers["Content-Type"]
            }\n\n${JSON.stringify(requisicaoSimulada.body, null, 2)}`}
          </pre>
        </section>
      )}
    </main>
  );
}
