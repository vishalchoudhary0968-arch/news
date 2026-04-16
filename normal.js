
let NewsContainer = document.getElementsByClassName("NewsContainer")[0];

async function GetNews() {

    let Res = await fetch("https://newsapi.org/v2/everything?q=india&sortBy=publishedAt&apiKey=5a4ed0bee67a4765959c647d4c394ae7")
    // fetch data layega 
    let Data = await Res.json();  // ye json ko js me convert karna h
    Display(Data.articles)
}

GetNews();  // sabse phle ye call hoga 

function Display(Data) {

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


/// without using search bar 