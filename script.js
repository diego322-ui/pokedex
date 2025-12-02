//Globale Variablen
const pokemonBilderQuelle = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/";

const pokemons = [
    { name: "Pikachu", type: "Elektro", image: `${pokemonBilderQuelle}25.png`},
    { name: "Glumanda", type: "Feuer", image: `${pokemonBilderQuelle}4.png`},
    { name: "Schiggy", type: "Wasser", image: `${pokemonBilderQuelle}7.png`},
    { name: "Bisasam", type: "Pflanze", image: `${pokemonBilderQuelle}1.png`},
    { name: "Evoli", type: "Normal", image: `${pokemonBilderQuelle}133.png`},
    { name: "Glurak", type: "Feuer", image: `${pokemonBilderQuelle}6.png`},
    { name: "Mauzi", type: "Normal", image: `${pokemonBilderQuelle}52.png`},
    { name: "Arceus", type: "Normal", image: `${pokemonBilderQuelle}493.png`},
    { name: "Georok", type: "Stein", image: `${pokemonBilderQuelle}74.png`},
    { name: "Ultrigaria", type: "Pflanze", image: `${pokemonBilderQuelle}70.png`},





];
//HTML-Elemente
let titel =document.createElement("div");
titel.id = "title-section";
titel.classList.add("container");
document.body.appendChild(titel);


let neu = document.createElement("h1");
neu.id = "title";
neu.textContent = "Pokédex";

titel.appendChild(neu)

let karten = document.createElement("div");
karten.id = "pokemon-cards";
karten.classList.add("container");
document.body.appendChild(karten);

for (const pokemon of pokemons) {
    console.log(pokemon);
    const card = document.createElement("div");
    card.classList.add("card");
    const title = document.createElement("h2");
    title.textContent = pokemon.name;
    const image = document.createElement("img");
    image.src = pokemon.image;
    const type = document.createElement("p");
    type.textContent = "Typ: " + pokemon.type;
    
    card.appendChild(title);
    card.appendChild(image);
    card.appendChild(type);

    document.getElementById("pokemon-cards").appendChild(card);

    if (pokemon.type === "Feuer") {
        type.style.color = "red";}
    if (pokemon.type === "Wasser") {
        type.style.color = "blue";}
    if (pokemon.type === "Pflanze") {
        type.style.color = "green";
    }

} 

//Funktionen
//Event-Listeners