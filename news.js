

let NewsContainer = document.getElementsByClassName("NewsContainer")[0];
let Searchbar = document.getElementById("searchbar");



function SearchNews() {
    GetNews(searchbar.value)
    searchbar.value = ""
}

async function GetNews(Topic) {

    let Res = await fetch(`https://newsapi.org/v2/everything?q=${Topic}&sortBy=publishedAt&apiKey=5a4ed0bee67a4765959c647d4c394ae7`);
    // fetch data layega 
    let Data = await Res.json();  // ye json ko js me convert karna h
    Display(Data.articles)
}

GetNews("India");  // sabse phle ye call hoga 

function Display(Data) {
    NewsContainer.innerHTML = ""; // clear all the data of old  news 

    for (let i of Data) {


        NewsContainer.innerHTML += `
      <div class="NewsCard">
                <img src="${i.urlToImage}" alt="">
                <div class="NewsInfo">
                    <h3>${i.title}</h3>
                    <p>${i.description} </p>
                    <p> ${i.author}</p>
                    <a href="${i.url}">Read more</a>
                </div>
            </div>

    `
    }
}