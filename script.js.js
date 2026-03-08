document.addEventListener('DOMContentLoaded', function() {
    const menuMusic = document.getElementById('menuMusic');
    const startButton = document.getElementById('startButton');
    const muteButton = document.getElementById('muteButton');

    // Inicia a música de fundo
    menuMusic.loop = true; // Faz a música tocar em loop
    menuMusic.play().catch(error => {
        console.log("Erro ao tentar tocar a música:", error);
    });

    // Função para reproduzir áudio
    function playAudio() {
        const audio = document.getElementById('myAudio');
        audio.play().catch(error => {
            console.log("Erro ao tentar tocar o áudio:", error);
        });
    }

    // Função para pausar áudio
    function pauseAudio() {
        const audio = document.getElementById('myAudio');
        audio.pause();
    }

    // Iniciar o jogo
    startButton.addEventListener('click', function() {
        // Pode pausar ou parar a música de fundo, se desejado
        menuMusic.pause(); // Pause a música de fundo ao iniciar o jogo
        window.location.href = 'game.html'; // Substitua 'game.html' pelo caminho para a página do jogo
    });

    // Mudar o estado do botão de mute
    muteButton.addEventListener('click', function() {
        if (menuMusic.muted) {
            menuMusic.muted = false; // Desmute a música
            muteButton.textContent = 'Mute'; // Troca o texto do botão
        } else {
            menuMusic.muted = true; // Mute a música
            muteButton.textContent = 'Unmute'; // Troca o texto do botão
        }
    });
});