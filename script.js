document.getElementById('botao-gerar').addEventListener('click', function() {
    const nome = document.getElementById('nome').value;
    const cargo = document.getElementById('cargo').value;
    const email = document.getElementById('email').value;
    const experiencias = document.getElementById('experiencias').value;

    if (!nome || !cargo || !email || !experiencias) {
        alert('Preenche todos os campos aí, mlk!');
        return;
    }

    const janela = window.open('', '_blank');
    janela.document.write(`
        <html>
        <head>
            <title>Currículo - ${nome}</title>
            <style>
                body { font-family: Arial; padding: 40px; line-height: 1.6; }
                h1 { color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px; }
                h2 { color: #007bff; margin-top: 30px; }
                .info { margin-bottom: 20px; }
            </style>
        </head>
        <body>
            <h1>${nome}</h1>
            <div class="info">
                <strong>Cargo Desejado:</strong> ${cargo}<br>
                <strong>E-mail:</strong> ${email}
            </div>
            <h2>Experiências</h2>
            <p>${experiencias.replace(/\n/g, '<br>')}</p>
        </body>
        </html>
    `);
    janela.document.close();
    janela.print();
});