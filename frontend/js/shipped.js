// Preenche a data automaticamente ao carregar
document.getElementById('data').valueAsDate = new Date();

// Função para preencher hora atual
function setHoraAtual(campoId) {
    const agora = new Date();
    const hora = agora.getHours().toString().padStart(2, '0');
    const minutos = agora.getMinutes().toString().padStart(2, '0');
    document.getElementById(campoId).value = `${hora}:${minutos}`;
}

// Envio do formulário
document.getElementById('formEmbarque').addEventListener('submit', function (e) {
    e.preventDefault();
    const dados = {
        data: document.getElementById('data').value,
        horaInicio: document.getElementById('horaInicio').value,
        horaFim: document.getElementById('horaFim').value,
        filial: document.getElementById('filial').value,
        paletes: document.getElementById('paletes').value
    };

    fetch('https://localhost/cd_nicolini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
    })
    .then(res => res.text())
    .then(msg => {
        alert(msg);
        carregarEmbarques(); // atualiza a tabela
    });
});

// Carrega os embarques do dia
function carregarEmbarques() {
    fetch('https://localhost/cd_nicolini')
        .then(res => res.json())
        .then(dados => {
            const tbody = document.querySelector('#tabelaEmbarques tbody');
            tbody.innerHTML = '';

            dados.forEach(item => {
                const linha = document.createElement('tr');
                linha.innerHTML = `
        <td><input type="time" class="form-control" value="${item.hora_inicio}" id="inicio-${item.id}"></td>
        <td><input type="time" class="form-control" value="${item.hora_fim}" id="fim-${item.id}"></td>
        <td><input type="text" class="form-control" value="${item.filial}" id="filial-${item.id}"></td>
        <td><input type="number" class="form-control" value="${item.paletes}" id="paletes-${item.id}"></td>
        <td>
            <button class="btn btn-sm btn-success" onclick="atualizarRegistro(${item.id})">Salvar</button>
        </td>
        `;
                tbody.appendChild(linha);
            });
        });
}

// Atualiza um embarque existente
function atualizarRegistro(id) {
    const dadosAtualizados = {
        horaInicio: document.getElementById(`inicio-${id}`).value,
        horaFim: document.getElementById(`fim-${id}`).value,
        filial: document.getElementById(`filial-${id}`).value,
        paletes: document.getElementById(`paletes-${id}`).value
    };

    fetch(`https://localhost/cd_nicolini/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosAtualizados)
    })
    .then(res => res.text())
    .then(msg => {
        alert(msg);
        carregarEmbarques();
    });
}

// Carrega na primeira vez
carregarEmbarques();
