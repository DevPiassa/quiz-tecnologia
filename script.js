document.addEventListener("DOMContentLoaded", function() {
    
    // mapeia os elementos  que serão manipulados.
    const quizForm = document.getElementById('quiz-form');
    const resultadoDiv = document.getElementById('resultado');

    // função principal que será chamada no 'submit' do formulário.
    quizForm.addEventListener('submit', function(event) {
        
       
        event.preventDefault(); 
        
        // --- Início da Lógica de Correção ---

        let pontuacao = 0;
        const totalPerguntas = 3; 

        // Validação da Pergunta 1 
        const q1 = document.querySelector('input[name="q1"]:checked');
        if (q1 && q1.value === 'google') {
            pontuacao++;
        }

        // Validação da Pergunta 2 
        const q2Inputs = document.querySelectorAll('input[name="q2"]:checked');
        let q2Valores = [];
        
        q2Inputs.forEach(function(input) {

            // normaliza para minúsculas.
            q2Valores.push(input.value.toLowerCase()); 
        });

       
        const q2Corretas = ['python', 'java'];

        
        if (q2Valores.length === q2Corretas.length && 
            q2Valores.includes('python') && 
            q2Valores.includes('java')) {
            
            pontuacao++;
        }

        // Validação da Pergunta 3 
        const q3 = document.querySelector('input[name="q3"]:checked');
        if (q3 && q3.value === 'cpu') {
            pontuacao++;
        }

       

        // --- Seção de Feedback Dinâmico  ---
        
        // Limpa a <div> de resultado para evitar placares duplicados em reenvios.
        resultadoDiv.innerHTML = ""; 

        let mensagem = "";
        let classeAlerta = ""; 

        // Define a mensagem e a classe de feedback com base na pontuação.
        if (pontuacao === totalPerguntas) {
            mensagem = `Excelente! Você acertou ${pontuacao} de ${totalPerguntas} perguntas! `;
            classeAlerta = "alert alert-success"; // Verde
        } else if (pontuacao > 0) {
            mensagem = `Bom trabalho! Você acertou ${pontuacao} de ${totalPerguntas} perguntas.`;
            classeAlerta = "alert alert-warning"; // Amarelo
        } else {
            mensagem = `Ops! Você acertou ${pontuacao} de ${totalPerguntas}. Tente novamente!`;
            classeAlerta = "alert alert-danger"; // Vermelho
        }

        // Criação dinâmica de elemento 
        const alerta = document.createElement('div');
        
        // Atribui as classes do Bootstrap e o conteúdo de texto.
        alerta.className = classeAlerta;
        alerta.setAttribute('role', 'alert');
        alerta.textContent = mensagem;

        // Insere o novo elemento (alerta) no DOM.
        resultadoDiv.appendChild(alerta);
        
        // Rola a página para mostrar o resultado.
        resultadoDiv.scrollIntoView({ behavior: 'smooth' });
    });
});