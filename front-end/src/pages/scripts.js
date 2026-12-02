let emailVerificado = false;
let veioDoCadastro = false;

const modalCodigo = document.getElementById('modal-codigo');
const modalTermos = document.getElementById('modal-termos');
const modalEsqueceu = document.getElementById('modal-esqueceu');


const btnAbrirTermos = document.getElementById('abrir-termos');
const btnFecharTermos = document.getElementById('fechar-termos');

if (btnAbrirTermos) {
    btnAbrirTermos.addEventListener('click', function(evento) {
        evento.preventDefault();
        modalTermos.showModal();
    });

    btnFecharTermos.addEventListener('click', function() {
        modalTermos.close();
    });
}


const btnVerificarEmail = document.getElementById('btn-verificar-email');

if (btnVerificarEmail) {
    btnVerificarEmail.addEventListener('click', function() {
        const campoEmail = document.getElementById('email');

     
        if (campoEmail.value === '') {
            alert('Por favor, digite seu e-mail antes de verificar.');
            return;
        }

        veioDoCadastro = true;
        document.getElementById('email-destino').textContent = campoEmail.value;
        modalCodigo.showModal();
    });
}


const btnAbrirEsqueceu = document.getElementById('abrir-esqueceu');
const btnFecharEsqueceu = document.getElementById('fechar-esqueceu');
const formEsqueceu = document.getElementById('form-esqueceu');

if (btnAbrirEsqueceu) {
    btnAbrirEsqueceu.addEventListener('click', function(evento) {
        evento.preventDefault();
        modalEsqueceu.showModal();
    });

    btnFecharEsqueceu.addEventListener('click', function(evento) {
        evento.preventDefault();
        modalEsqueceu.close();
    });

    formEsqueceu.addEventListener('submit', function(evento) {
        evento.preventDefault();
        const emailRecuperacao = document.getElementById('email-recuperacao').value;

        veioDoCadastro = false;
        document.getElementById('email-destino').textContent = emailRecuperacao;

        modalEsqueceu.close();
        modalCodigo.showModal();
    });
}


const formCodigo = document.getElementById('form-codigo');
const btnFecharCodigo = document.getElementById('fechar-codigo');

if (formCodigo) {
    btnFecharCodigo.addEventListener('click', function() {
        modalCodigo.close();
    });

    formCodigo.addEventListener('submit', function(evento) {
        evento.preventDefault();
        const codigoDigitado = document.getElementById('codigo-otp').value;

        if (codigoDigitado === '123456') {
            modalCodigo.close();

            if (veioDoCadastro === true) {
                emailVerificado = true;
                document.getElementById('email').readOnly = true;
                btnVerificarEmail.textContent = 'Verificado';
                alert('E-mail verificado com sucesso!');
            } else {
                window.location.href = 'recuperar-senha.html';
            }
        } else {
            alert('Código incorreto! Digite 123456 para testar.');
        }
    });
}

// cadastro form validation
const formCadastro = document.getElementById('form-cadastro');

if (formCadastro) {
    formCadastro.addEventListener('submit', function(evento) {
        evento.preventDefault();

        const nome = document.getElementById('nome').value;
        const senha = document.getElementById('senha').value;
        const confirmarSenha = document.getElementById('confirmar-senha').value;
        const discordo = document.getElementById('discordo').checked;

        if (emailVerificado === false) {
            alert('Você precisa clicar em Verificar e-mail primeiro.');
        } else if (senha !== confirmarSenha) {
            alert('As senhas não são iguais!');
        } else if (discordo === true) {
            alert('Você precisa aceitar os termos.');
        } else {
            sessionStorage.setItem('nomeUsuario', nome);
            window.location.href = 'boas-vindas.html';
        }
    });
}

// recover password 
const formRecuperar = document.getElementById('form-recuperar-senha');

if (formRecuperar) {
    formRecuperar.addEventListener('submit', function(evento) {
        const novaSenha = document.getElementById('nova-senha').value;
        const confirmarNova = document.getElementById('confirmar-nova-senha').value;

        if (novaSenha !== confirmarNova) {
            evento.preventDefault();
            alert('As senhas não são iguais!');
        }
    });
}

// boas-vindas
const spanNomeUsuario = document.getElementById('nome-usuario');

if (spanNomeUsuario) {
    const nomeSalvo = sessionStorage.getItem('nomeUsuario');

    if (nomeSalvo === null) {
        alert('Você precisa criar uma conta primeiro!');
        window.location.href = 'cadastro.html';
    } else {
        spanNomeUsuario.textContent = nomeSalvo;
    }

    const btnVoltarInicio = document.getElementById('voltar-inicio');
    if (btnVoltarInicio) {
        btnVoltarInicio.addEventListener('click', function() {
            sessionStorage.removeItem('nomeUsuario');
        });
    }
}