const quotes = [
  { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
  { text: "It's not whether you get knocked down, it's whether you get up.", author: "Vince Lombardi" },
  { text: "If you are working on something exciting, it will keep you motivated.", author: "Elon Musk" },
  { text: "Success is not in what you have, but who you are.", author: "Bo Bennett" },
  { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown" },
  { text: "Dream bigger. Do bigger.", author: "Unknown" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "Opportunities don't happen. You create them.", author: "Chris Grosser" },
  { text: "Everything you can imagine is real.", author: "Pablo Picasso" },
  { text: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" },
  { text: "Little by little, one travels far.", author: "J.R.R. Tolkien" },
  { text: "Great things never come from comfort zones.", author: "Unknown" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
  { text: "Failure is not the opposite of success; it's part of success.", author: "Arianna Huffington" },
  { text: "Your limitation—it’s only your imagination.", author: "Unknown" },
  { text: "Sometimes later becomes never. Do it now.", author: "Unknown" },
  { text: "Success doesn’t just find you. You have to go out and get it.", author: "Unknown" },
  { text: "The only way to achieve the impossible is to believe it is possible.", author: "Charles Kingsleigh" }
];

const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const newQuoteBtn = document.getElementById('newQuoteBtn');
const quoteBox = document.getElementById('quoteBox');

function generateQuote(){
  quoteBox.style.opacity=0;
  setTimeout(()=>{
    const randomIndex = Math.floor(Math.random()*quotes.length);
    const quote = quotes[randomIndex];

    quoteText.textContent=quote.text
    quoteAuthor.textContent=quote.author;
    quoteBox.style.opacity=1;
  },300)
}
newQuoteBtn.addEventListener('click',generateQuote);