var CardData = [
    {
        Tittle: "Aaradhya",
        Description: "Specializes in red carpet looks and luxury with 10+ years experience.",
        CardImage: "assists/images/Card.jpg",
    },
    {
        Tittle: "Ramesh",
        Description: "Expert in contemporary men's fashion and business attire styling.",
        CardImage: "assists/images/11434205.png",
    },
    {
        Tittle: "Saanvi",
        Description: "Specializes in blending traditional and contemporary fashion styles.",
        CardImage: "assists/images/Card.jpg",
    }
];

for (var i = 0; i < CardData.length; i++) {
    document.getElementById('usercard').innerHTML += `
        <div class="col-md-4 mb-4">
            <div class="card" style="width: 18rem;">
                <img src="${CardData[i].CardImage}" class="card-img-top" alt="...">
                <div class="card-body">
                    <h5 class="card-title">${CardData[i].Tittle}</h5>
                    <p class="card-text">${CardData[i].Description}</p>
                </div>
            </div>
        </div>
    `;
}

