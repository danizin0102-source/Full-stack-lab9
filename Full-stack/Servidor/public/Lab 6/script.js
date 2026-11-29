const canvas = document.getElementById('meuCanvas');
const ctx = canvas.getContext('2d');

// Instancia a imagem que será desenhada no Canvas
const img = new Image();
// Imagem de exemplo (substitua pelo caminho de uma imagem local se preferir)
img.src = 'https://cdn-icons-png.flaticon.com/512/616/616408.png'; 

// Dimensões da imagem no Canvas
const imgLargura = 40;
const imgAltura = 40;

// Posição inicial da imagem (centralizada no canvas por padrão)
let imgX = (canvas.width / 2) - (imgLargura / 2);
let imgY = (canvas.height / 2) - (imgAltura / 2);

// Função responsável por desenhar a imagem na tela
function desenhar() {
    // Limpa o canvas antes de redesenhar
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Desenha a imagem na posição calculada
    ctx.drawImage(img, imgX, imgY, imgLargura, imgAltura);
}

// Desenha a imagem assim que ela terminar de carregar
img.onload = () => {
    desenhar();
};

// Evento que escuta o movimento do ponteiro do mouse
canvas.addEventListener('mousemove', (e) => {
    // Obtém a posição do canvas em relação à janela do navegador
    const rect = canvas.getBoundingClientRect();
    
    // Posição do ponteiro do mouse dentro do Canvas
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // JS: Centraliza o ponteiro do mouse na imagem
    let posX = mouseX - (imgLargura / 2);
    let posY = mouseY - (imgAltura / 2);

    // JS: Impede que a imagem desapareça / saia dos limites do Canvas
    // Eixo X (Horizontal)
    if (posX < 0) {
        posX = 0;
    } else if (posX + imgLargura > canvas.width) {
        posX = canvas.width - imgLargura;
    }

    // Eixo Y (Vertical)
    if (posY < 0) {
        posY = 0;
    } else if (posY + imgAltura > canvas.height) {
        posY = canvas.height - imgAltura;
    }

    // Atualiza as posições finais e redesenha o canvas
    imgX = posX;
    imgY = posY;
    desenhar();
});