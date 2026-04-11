const grid = document.getElementById('pokemon-grid');
const loader = document.getElementById('loader');

async function getPokemonData() {
   try {
      const response = await fetch('https://pokeapi.co/api/v2/pokemon/?limit=6');
      const data = await response.json();

      const promises = data.results.map(async (pokemon) => {
      const res = await fetch(pokemon.url);
      return await res.json();
      });

      const results = await Promise.all(promises);
      
        loader.style.display = 'none'; // Скрываем загрузку
      displayPokemon(results);
      
   } catch (error) {
      loader.textContent = "Ошибка при загрузке :(";
      console.error(error);
   }
}

function displayPokemon(pokemonList) {
   pokemonList.forEach(p => {
      const card = document.createElement('div');
      card.className = 'card';
      
      card.innerHTML = `
            <img src="${p.sprites.front_default}" alt="${p.name}">
            <h3>${p.name}</h3>
            <span class="type">${p.types[0].type.name}</span>`;
      
      grid.appendChild(card);
   });
}

// Запуск функции
getPokemonData();
