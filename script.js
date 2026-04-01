async function searchAnime() {

    const query = document.getElementById("searchInput").value;

    const response = await fetch(
        `https://api.jikan.moe/v4/anime?q=${query}`
    );

    const data = await response.json();

    displayAnime(data.data);

}

function displayAnime(animeList) {

    const container =
        document.getElementById("animeContainer");

    container.innerHTML = "";

    animeList.forEach(anime => {

        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <img src="${anime.images.jpg.image_url}">
            <h3>${anime.title}</h3>
        `;

        container.appendChild(card);

    });

}