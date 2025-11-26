const container = document.querySelector(".container");

// CORREÇÃO 1: Renomeado para qrCodeGenerateBtn (o botão de clique)
const qrCodeGenerateBtn = document.querySelector("#qr-form-button"); 

// CORREÇÃO 2: Variável renomeada e seletor ajustado (assumindo que o input está dentro de '#qr-form')
const qrCodeInput = document.querySelector("#qr-form input"); 

// CORREÇÃO 3: Seletor ajustado para a imagem dentro do elemento com id="qr-code"
const qrCodeImg = document.querySelector("#qr-code img"); 



function generatorQrCode() {
    const qrCodeInputValue = qrCodeInput.value;

    // Se não houver valor, remove a classe 'active' para fechar a visualização do QR Code se necessário
    if (!qrCodeInputValue) {
        container.classList.remove("active");
        return;
    }

    // Usando a variável do botão de geração
    qrCodeGenerateBtn.innerText = "Gerando código...";

    // Usando template literal para a URL da API
    qrCodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrCodeInputValue}`;
    
    qrCodeImg.addEventListener("load", () =>  {
        container.classList.add("active");
        qrCodeGenerateBtn.innerText = "Código criado"; // Usando a variável correta
    });
}

// CORREÇÃO 4: O listener deve ser adicionado ao botão de clique
qrCodeGenerateBtn.addEventListener("click", () => {
    generatorQrCode();
});

qrCodeGenerateBtn.addEventListener("keydown", (e) => {
 
    if (e==="enter") {
        generatorQrCode();
    }
});

qrCodeInput.addEventListener("keyup", () => {
    if (qrCodeInput.value) {
         container.classList.remove("active");
        qrCodeGenerateBtn.innerText = "gerar QR Code";

    }
})

