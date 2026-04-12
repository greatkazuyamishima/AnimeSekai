let globalAnimeList = [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

async function searchAnime() {
    const query = document.getElementById("searchInput").value;
    const loading = document.getElementById("loading");

    if (!query) {
        alert("Enter something");
        return;
    }

    loading.style.display = "block";

    const response = await fetch(`https://api.jikan.moe/v4/anime?q=${query}`);
    const data = await response.json();

    loading.style.display = "none";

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
        animeList.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (sort === "rating") {
        animeList.sort((a, b) => b.score - a.score);
    }

    displayAnime(animeList);
}

function displayAnime(animeList) {
    const container = document.getElementById("animeContainer");

    if (animeList.length === 0) {
        container.innerHTML = "<h2>No results found</h2>";
        return;
    }

    container.innerHTML = animeList.map(anime => {
        const isFav = favorites.some(f => f.mal_id === anime.mal_id);

        return `
        <div class="card" onclick='openPopup(${JSON.stringify(anime)})'>
            <img src="${anime.images.webp.large_image_url}">
            
            <div class="info">
                ⭐ ${anime.score || "N/A"}
            </div>

            <div class="fav" onclick="toggleFavorite(event, ${anime.mal_id})">
                ${isFav ? "❤️" : "🤍"}
            </div>
        </div>
        `;
    }).join("");
}

function toggleFavorite(event, id) {
    event.stopPropagation();

    const anime = globalAnimeList.find(a => a.mal_id === id);

    const index = favorites.findIndex(f => f.mal_id === id);

    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(anime);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
    applyChanges();
}

function showFavorites() {
    displayAnime(favorites);
}

document.getElementById("searchInput")
.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        searchAnime();
    }
});

let bannerList = [];
let index = 0;

async function loadBanner() {
    const response = await fetch("https://api.jikan.moe/v4/top/anime");
    const data = await response.json();

    bannerList = data.data.slice(0, 5);
    startSlider();
}

function startSlider() {
    if (bannerList.length === 0) return;

    showBanner();

    setInterval(() => {
        index = (index + 1) % bannerList.length;
        showBanner();
    }, 3000);
}

function showBanner() {
    const anime = bannerList[index];

    const img =
        anime.images.webp?.large_image_url ||
        anime.images.jpg.large_image_url;

    document.getElementById("bannerBg").src = img;
    document.getElementById("bannerPoster").src = img;

    document.getElementById("bannerInfo").innerHTML = `
        <h2>${anime.title}</h2>
        <p>⭐ ${anime.score}</p>
    `;
}

function openPopup(anime) {
    document.getElementById("popup").style.display = "flex";

    const img =
        anime.images.webp?.large_image_url ||
        anime.images.jpg.large_image_url;

    document.getElementById("popupImg").src = img;

    document.getElementById("popupInfo").innerHTML = `
        <h2>${anime.title}</h2>
        <p>⭐ ${anime.score || "N/A"}</p>
        <p>${anime.synopsis || "No description available"}</p>
    `;
}

document.getElementById("closeBtn").onclick = function() {
    document.getElementById("popup").style.display = "none";
};

window.onclick = function(e) {
    const popup = document.getElementById("popup");
    if (e.target === popup) {
        popup.style.display = "none";
    }
};

loadBanner();