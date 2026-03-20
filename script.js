// --- 1. LÓGICA DO LABORATÓRIO (NetAcad) ---

let contacts = [
    {
        name: "Maxwell Wright",
        phone: "(0191) 719 6495",
        email: "Curabitur.egestas.nunc@nonummyac.co.uk"
    },
    {
        name: "Raja Villarreal",
        phone: "0866 398 2895",
        email: "posuere.vulputate@sed.com"
    },
    {
        name: "Helen Richards",
        phone: "0800 1111",
        email: "libero@convallis.edu"
    }
];

// Adicionando o novo contato
contacts.push({
    name: "Gabriel Ribeiro",
    phone: "0913 531 3030",
    email: "Euamoaanaclara@gmail.com"
});

// Remover qualquer contato chamado Gabriel Ribeiro (solicitação do usuário)
contacts = contacts.filter(contact => contact.name.toLowerCase().trim() !== 'gabriel ribeiro');

// Pegando os índices
let firstIndex = 0;
let lastIndex = contacts.length - 1;

// Criando as strings no formato exigido
let firstContactStr = `${contacts[firstIndex].name} / ${contacts[firstIndex].phone} / ${contacts[firstIndex].email}`;
let lastContactStr = `${contacts[lastIndex].name} / ${contacts[lastIndex].phone} / ${contacts[lastIndex].email}`;

// Console log original do Lab
console.log(firstContactStr);
console.log(lastContactStr);


// --- 2. MANIPULAÇÃO DO DOM (Visual do App) ---

// Injetar os resultados exigidos no HTML
const labOutput = document.getElementById('lab-output');
labOutput.innerHTML = `
    <div class="contact-card">
        <span class="card-badge">PRIMEIRO [0]</span>
        <div class="card-data">
            <strong>${contacts[firstIndex].name}</strong><br>
            📞 ${contacts[firstIndex].phone}<br>
            ✉️ ${contacts[firstIndex].email}
        </div>
    </div>
    
    <div class="contact-card">
        <span class="card-badge">ÚLTIMO [${lastIndex}]</span>
        <div class="card-data">
            <strong>${contacts[lastIndex].name}</strong><br>
            📞 ${contacts[lastIndex].phone}<br>
            ✉️ ${contacts[lastIndex].email}
        </div>
    </div>
`;

// Opcional: Renderizar a lista completa de contatos abaixo para ficar visualmente rico
const fullList = document.getElementById('full-list');
contacts.forEach((contact, index) => {
    fullList.innerHTML += `
        <li class="list-item">
            <span class="item-name">${index}. ${contact.name}</span>
            <span class="item-details">${contact.phone}</span>
        </li>
    `;
});