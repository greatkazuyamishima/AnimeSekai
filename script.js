let globalAnimeList = [];

async function searchAnime() {
    const query = document.getElementById("searchInput").value;

    if (!query) {
        alert("Enter something");
        return;
    }

    const response = await fetch(`https://api.jikan.moe/v4/anime?q=${query}`);
    const data = await response.json();

    globalAnimeList = data.data;
    applyChanges();
}

function applyChanges() {
    let animeList = [...globalAnimeList];

    const filter = document.getElementById("filter").value;
    const sort = document.getElementById("sort").value;

    if (filter === "high") {
        animeList = animeList.filter(a => a.score >= 8);
    }

    if (sort === "az") {
        animeList = animeList.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (sort === "rating") {
        animeList = animeList.sort((a, b) => b.score - a.score);
    }

    displayAnime(animeList);
}

function displayAnime(animeList) {
    const container = document.getElementById("animeContainer");

    container.innerHTML = animeList.map(anime => `
        <div class="card">
            <img src="${anime.images.jpg.image_url}">
            <h3>${anime.title}</h3>
            <p>⭐ ${anime.score}</p>
        </div>
    `).join("");
}

document.getElementById("searchInput")
.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        searchAnime();
    }
});