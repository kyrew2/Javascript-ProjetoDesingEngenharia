const axios = require("axios");

const BASE_URL = "https://swapi.dev/api/";

async function getPeople(peopleId) {
    const response = await axios.get(`${BASE_URL}people/${peopleId}`);
    let {name, gender, homeworld, films} = response.data;

    console.table([name, gender, homeworld, films]);

    const response2 = await axios.get(homeworld);
    let homeworldName = response2?.data?.name; //   o "?" antes do ponto, trata a requisição e não estoura um erro, apenas aparece como undefined

    console.log(homeworldName);

    // let filmTitles = []
    // for (let film of films) {
    //     const response3 = await axios.get(film);
    //     filmTitles.push(response3.data.title);
    //     console.table(filmTitles);
    // }

    const promises = films.map((film) => axios.get(film));
    const response4 = await Promise.all(promises);
    let filmTitles = response4.map((resp) => resp.data.title);
    console.table(filmTitles);
}

getPeople(1);