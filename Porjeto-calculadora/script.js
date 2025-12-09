var display = document.getElementById('display');
var buttons = document.querySelectorAll('.btn');
var clear = document.getElementById('clear');
var historyList = document.getElementById('historyList');

var currentInput = '';
var calcHistory = [];

console.log("Sistema iciniado. Aguardando a entrada do usuário!");


for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function () {
        var value = this.textContent;

        console.log("Botão clicado:", value);

        if(value === "=") {
            try {
                console.log("Expressão antes do cálculo:", currentInput);

                if(currentInput === '') {
                    console.log("Nenhuma expressão digitada:")
                    return;
                }

                var result = eval(currentInput);
                console.log("Resultado calculado:", result);

                display.value = result;

                calcHistory.push(currentInput + " = " + result);
                updateHistory();

                currentInput = result.toString();

            } catch (error) {
                console.error("Erro no cálculo:", error);
                display.value = "Erro";
                currentInput = '';

            }
        
        } else {

            currentInput += value;
            console.log("Input atualizado: ", currentInput);
            display.value = currentInput;

        }
        
        
    });
}

clear.addEventListener('click', function() {
console.log("Limpeza de tela e variáveis.");
currentInput = '';
display.value = '';
});



function updateHistory() {
    console.log("Atualizando o histórico de cálculos...");
    historyList.innerHTML = '';

    var reserved = calcHistory.slice().reverse();

    for(var j = 0; j < reserved.length; j++) {
        var li = document.createElement('li');
        li.textContent = reserved[j];
        historyList.appendChild(li);
    
    }
}