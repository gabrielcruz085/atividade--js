const cardGrid = document.getElementById('card-grid');
const btnAdd = document.getElementById('btn-add');
const btnLoad = document.getElementById('btn-load');

let cardCounter = 0;


function createCardElement(title, content) {
    cardCounter++;

    const card = document.createElement('div');
    card.classList.add('card');
    card.setAttribute('data-id', cardCounter); 

    card.innerHTML = `
        <h3>${title}</h3>
        <p>${content}</p>
        <span class="card-id">ID: #${cardCounter}</span>
    `;

    return card;
}


btnAdd.addEventListener('click', () => {
    const novoCard = createCardElement(
        `Card Manual ${cardCounter + 1}`, 
        'Este card foi adicionado clicando no botão principal.'
    );
    cardGrid.appendChild(novoCard);
});

btnLoad.addEventListener('click', async () => {
    try {
        const response = await fetch('dados.json');
        if (!response.ok) throw new Error('Erro ao carregar dados');
        
        const dados = await response.json();
        
        dados.forEach(item => {
            const cardJson = createCardElement(item.titulo, item.conteudo);
            cardGrid.appendChild(cardJson);
        });
    } catch (error) {
        console.error('Falha na requisição:', error);
        alert('Não foi possível carregar os dados do JSON.');
    }
});