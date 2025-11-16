let food = document.querySelector(".food");
let indian = document.querySelector("#indian");
let canadian = document.querySelector("#canadian");
let american = document.querySelector("#american");
let thai = document.querySelector("#thai");
let british = document.querySelector("#british");
let russian = document.querySelector("#russian");

let recipe;
const fetchData = async (area) => {
    const api = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    const data = await api.json();
    recipe = data.meals;
    showData(recipe);
};
const searchRecipe = async () => {
    let input = document.querySelector("#search")
    input.addEventListener('keydown', async (e) => {
        if (e.key === "Enter") {
            let inputvalue = input.value
            const api = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${inputvalue}`);
            const data = await api.json();
            recipe = data.meals;
            showData(recipe);
        }
    });
}
searchRecipe()
let showData = (recipe) => {
    if (!recipe) {
    food.innerHTML = "<h3>No results found</h3>";
    return;
}
    food.innerHTML = recipe
        .map((meal) => `
<div style="text-align:center">
<img src='${meal.strMealThumb}'style="width:220px;border-radius:10px; border:2px solid blue"/>

<h5 style="margin:10px">${meal.strMeal}</h5>
</div>
`).join(" ");
}

american.addEventListener('click', () => {
    fetchData('American')
});
canadian.addEventListener('click', () => {
    fetchData('Canadian')
});
thai.addEventListener('click', () => {
    fetchData('Thai')
});
british.addEventListener('click', () => {
    fetchData('British')
});
russian.addEventListener('click', () => {
    fetchData('Russian')
});
indian.addEventListener('click', () => {
    fetchData('Indian')
});
fetchData('Indian')
