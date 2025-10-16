var quotes =[
    {quote: "“Be yourself; everyone else is already taken.”" , author: "Oscar Wilde" },
    {quote: "“So many books, so little time.”" , author: "Frank Zappa" },
    {quote: "“Be the change that you wish to see in the world.”" , author: "Mahatma Gandhi" }
];

function newQuote(){


   var i = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[i].quote;
    document.getElementById("author").innerText = "- " + quotes[i].author;
}

