<?php
header("Content-Type: application/json; charset=UTF-8");

try {
    require_once __DIR__ . "/dados-conexao.inc.php";
    require_once __DIR__ . "/conectar.inc.php";
    require_once __DIR__ . "/criar-banco.inc.php";
    require_once __DIR__ . "/abrir-banco.inc.php";
    require_once __DIR__ . "/definir-utf8.inc.php";
    require_once __DIR__ . "/criar-tabela-veiculo.inc.php";

    $sql = "SELECT * FROM $tabelaVeiculo";
    $resultado = mysqli_query($conexao, $sql);

    if (!$resultado) {
        http_response_code(500);
        echo json_encode(
            ["erro" => "Falha ao consultar veículos no MySQL."],
            JSON_UNESCAPED_UNICODE
        );
        return;
    }

    $veiculos = [];
    while ($linha = $resultado->fetch_assoc()) {
        $veiculos[] = $linha;
    }

    echo json_encode($veiculos, JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(
        ["erro" => "Erro interno no servidor."],
        JSON_UNESCAPED_UNICODE
    );
} finally {
    if (isset($conexao) && $conexao instanceof mysqli) {
        require_once __DIR__ . "/desconectar.inc.php";
    }
}
