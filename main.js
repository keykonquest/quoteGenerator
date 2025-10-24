
let btn = document.querySelector("#new-quote")
let quote = document.querySelector(".quote")
let author = document.querySelector(".author")

const quotes = [
    {
        quote: "Health is the greatest gift, contentment the greatest wealth, faithfulness the best relationship.",
        author: "Buddha"
    }, {
        quote: "The best and most beautiful things in the world cannot be seen or even touched - they must be felt with the heart..",
        author: "Helen Keller"
    }, {
        quote: "It is never too late to be what you might have been.",
        author: "George Eliot"
    }, {
        quote: "If you love what you do, if you love going to the office, if you really like it - not just say it, but really like it - it keeps you young and energised.",
        author: "Donald Trump"
    }, {
        quote: "I am not bound to win, but I am bound to be true. I am not bound to succeed, but I am bound to live by the light that I have.",
        author: "Abraham Lincoln"
    },];


btn.addEventListener('click', () => {
    
    let random = Math.floor(Math.random() * quotes.length);

    while (quote.innerText == quotes[random].quote) {
        random = Math.floor(Math.random() * quotes.length)
    };

    quote.innerText = quotes[random].quote;
    author.innerText = quotes[random].author;
})