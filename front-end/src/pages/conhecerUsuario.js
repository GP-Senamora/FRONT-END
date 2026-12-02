
const botoesGosto = document.querySelectorAll('.btn-gosto');

for (let i = 0; i < botoesGosto.length; i++) {
    botoesGosto[i].addEventListener('click', function() {
        this.classList.toggle('selecionado');
    });
}


const btnProximo = document.getElementById('btn-proximo-gostos');

if (btnProximo) {
    btnProximo.addEventListener('click', function() {
        const selecionados = document.querySelectorAll('.btn-gosto.selecionado');

        if (selecionados.length === 0) {
            alert('Selecione pelo menos 1 gosto para continuar!');
        } else {
            let listaEscolhida = [];

            for (let i = 0; i < selecionados.length; i++) {
                const texto = selecionados[i].textContent.replace('×', '').trim();
                listaEscolhida.push(texto);
            }

            sessionStorage.setItem('gostosUsuario', listaEscolhida.join(', '));

            window.location.href = 'pergunta-2.html';
        }
    });
}