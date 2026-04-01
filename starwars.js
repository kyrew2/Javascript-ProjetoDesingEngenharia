// Importa a biblioteca axios para realizar as requisições HTTP
const axios = require("axios");

// Define a URL base da API de Star Wars para evitar repetição no código
const BASE_URL = "https://swapi.dev/api/";

// Declara uma função assíncrona que recebe o ID de uma pessoa
async function getPeople(peopleId) {
    // Realiza uma requisição GET concatenando a URL base com o endpoint de pessoas e o ID
    // O 'await' faz o código esperar a resposta antes de prosseguir
    const response = await axios.get(`${BASE_URL}people/${peopleId}`);

    // Usa desestruturação para extrair apenas os campos necessários do objeto retornado pela API
    let {name, gender, homeworld, films} = response.data;

    // Exibe os dados extraídos em formato de tabela no console para facilitar a visualização
    console.table([name, gender, homeworld, films]);

    // O campo 'homeworld' é um link; aqui fazemos uma nova requisição para obter os detalhes do planeta
    const response2 = await axios.get(homeworld);

    // O '?. (Optional Chaining)' verifica se 'response2' e 'data' existem antes de acessar 'name'
    // Se algo no caminho for nulo ou indefinido, ele retorna 'undefined' em vez de travar o código com um erro
    let homeworldName = response2?.data?.name; 

    // Imprime o nome do planeta natal no console
    console.log(homeworldName);

    // O código abaixo (comentado) faria as requisições de filmes uma por uma (sequencial),
    // o que seria muito mais lento se houvesse muitos filmes.
    
    // let filmTitles = []
    // for (let film of films) {
    //     const response3 = await axios.get(film);
    //     filmTitles.push(response3.data.title);
    //     console.table(filmTitles);
    // }

    // Cria um array de promessas: o .map percorre a lista de URLs de filmes e inicia 
    // todas as requisições simultaneamente, sem esperar uma terminar para começar a outra.
    const promises = films.map((film) => axios.get(film));

    // O Promise.all aguarda até que TODAS as requisições paralelas no array 'promises' sejam concluídas
    const response4 = await Promise.all(promises);

    // Após receber todas as respostas, cria um novo array contendo apenas os títulos dos filmes
    let filmTitles = response4.map((resp) => resp.data.title);

    // Exibe a lista final de títulos de filmes em uma tabela
    console.table(filmTitles);
}

// Executa a função passando o ID 1 (Luke Skywalker) como argumento
getPeople(1);