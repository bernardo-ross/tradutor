
let inputTexto = document.querySelector(".input-texto")
let traducaoTexto = document.querySelector(".traducao")
let idioma = document.querySelector(".idioma")

async function traduzir() {

    let endereco = "https://api.mymemory.translated.net/get?q="
        + inputTexto.value
        + "&langpair=pt-BR|"
        + idioma.value

    let resposta = await fetch(endereco)

    let dados = await resposta.json()

    traducaoTexto.textContent = dados.responseData.translatedText

}

function ouvirVoz() {
    // cross-browser constructor (some mobile browsers use unprefixed API)
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert('Reconhecimento de voz não é suportado neste navegador.');
        return;
    }

    let reconhecimentoVoz = new SpeechRecognition();
    reconhecimentoVoz.lang = "pt-BR";
    reconhecimentoVoz.interimResults = false; // only final results

    reconhecimentoVoz.onresult = (evento) => {
        let textoTranscricao = evento.results[0][0].transcript;
        inputTexto.value = textoTranscricao;
        traduzir();
    };

    reconhecimentoVoz.onerror = (e) => {
        console.error('Erro no reconhecimento de voz:', e);
    };

    reconhecimentoVoz.start();
}

