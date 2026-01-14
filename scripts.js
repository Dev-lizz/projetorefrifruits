let list = document.querySelectorAll('.item') // Busca todos os elementos que têm a classe 'item' e os coloca em um array.
let next = document.getElementById('next') // Seleciona o botão "Próximo" pelo ID.
let prev = document.getElementById('prev') // Seleciona o botão "Anterior" pelo ID.

let count = list.length // Armazena a quantidade total de itens (ex: se tiver 3 fotos, count será 3).
let active = 0 // Define o índice do item que está visível no momento (começa no primeiro, que é 0).

next.onclick = () =>{ 
    // 1. Localiza o elemento que está com a classe 'active' no momento e a remove.
    let activeOld = document.querySelector('.active')
    activeOld.classList.remove('active')

    // 2. Cálculo do próximo índice:
    // Se 'active' for a última posição (count - 1), ele volta para 0.
    // Caso contrário, soma +1.
    active = active >= count-1 ? 0: active + 1
    // 3. Adiciona a classe 'active' ao novo item da lista baseado no novo índice.
    list[active].classList.add('active')
}

prev.onclick = () =>{
    // 1. Mesma lógica: remove a classe do item que estava ativo antes.
    let activeOld = document.querySelector('.active')
    activeOld.classList.remove('active')

    // 2. Cálculo do índice anterior:
    // Se 'active' for 0 (primeiro item), ele pula para a última posição (count - 1).
    // Caso contrário, subtrai -1.
    active = active <= 0 ? count - 1: active -1;
    // 3. Aplica a classe 'active' ao item selecionado.
    list[active].classList.add('active')
}