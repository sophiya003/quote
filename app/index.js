const QUOTES = [
    {text : "Life cannot have had a random beginning" ,category: "science", author:"Fred Hoyle, English Astronomer"},
    {text : "I find it quite improbably that such order came out of chaos." ,category: "science", author:"Allan Sandage, American Astronomer"},
    {text : "Our bodies actually depend on other stars." ,category: "science", author:"Jennifer Wiseman, Astrophysicist"},
    {text : "The human mind is not capable of grasping the universe." ,category: "science", author:"Albert Einstein, Theoretical Physicist"},
    {text : "Science makes people reach selflessly for truth and objectivity." ,category: "science", author:"Lise Meitner, Physicist"},
    {text : "There is hope, even when your brain tells you there isn’t.." ,category: "psychology", author:"John Green, Author"},
    {text : "Just when the caterpillar thought the world was ending, he turned into a butterfly." ,category: "psychology", author:"Anonymous proverb"},
    {text : "Happiness can be found even in the darkest of times, if one only remembers to turn on the light." ,category: "psychology", author:"Albus Dumbledore, Fictional Character"},
    {text : "The greatest discovery of my generation is that a human being can alter his life by altering his attitudes." ,category: "psychology", author:"William James, Philosopher"},
    {text : "Rejection is an opportunity for your selection." ,category: "management", author:"Bernard Branson"},
    {text : "The art of communication is the language of leadership." ,category: "management", author:"James Humes, Author"},
    {text : "Management is doing things right; leadership is doing the right things." ,category: "management", author:"Peter Drucker, Management Consultant"},

        

];

const categoryColors = {
  science: "#e0f2fe",
  psychology: "#f3e8ff",
  management: "#ecfeff"
};


const lightBg = [
  "#fde2e4",
  "#e2f0fb", 
  "#f3e8ff", 
  "#e6f4ea", 
  "#fff1c1",
  "#e0f2f1" 
]

const appState = {
currentIndex: 0,
currentCategory: "all",
fontSize: 1.4,
darkMode: false
};

const categorySelection = document.getElementById("cateogry");
const quoteBox = document.getElementById("quote-box");
const authorBox = document.getElementById("author-box");
const increaseFontBtn = document.getElementById("increase-font");
const decreaseFontBtn = document.getElementById("decrease-font");
const themeToggle = document.getElementById("theme-toggle");
const nextQuoteBtn = document.getElementById("nextquote");
const prevQuoteBtn = document.getElementById("prevquote");
const randomQuoteBtn = document.getElementById("randomquote");
const counter = document.getElementById("counter");

function loadCategoryOptions() {
    const categories = ['all', ...new Set(QUOTES.map(quote => quote.category))]
    categorySelection.innerHTML = categories.map( c => `<option value="${c}">${c}</option>`).join("");
}



function getFilteredQuotes() {
if (appState.currentCategory === "all") return QUOTES;
return QUOTES.filter(q => q.category === appState.currentCategory);
}



function showQuote() {
const list = getFilteredQuotes();
const q = list[appState.currentIndex % list.length];
quoteBox.textContent = q.text;
authorBox.textContent = `— ${q.author}`;
 counter.textContent = `Quote ${appState.currentIndex + 1} of ${list.length}`;
quoteBox.style.fontSize = appState.fontSize + "rem";
}


function changeBackgroundColor() {
    if(!themeToggle.checked)
    {
        const randomIndex = Math.floor(Math.random()*lightBg.length);
        document.body.style.backgroundColor = lightBg[randomIndex];
    }
}


quoteBox.style.backgroundColor =
  categoryColors[appState.currentCategory] || "var(--box-bg)";

  


nextQuoteBtn.onclick = () =>{
    const list = getFilteredQuotes();
    appState.currentIndex = (appState.currentIndex + 1) % list.length;
    showQuote();
    changeBackgroundColor();
}

prevQuoteBtn.onclick = () =>{
    const list = getFilteredQuotes();
    appState.currentIndex = (appState.currentIndex - 1 + list.length) % list.length;
    showQuote();
    changeBackgroundColor();
}

randomQuoteBtn.onclick = () =>{
    const list = getFilteredQuotes();
    appState.currentIndex = Math.floor(Math.random()*list.length);
    showQuote();
    changeBackgroundColor();
}   

categorySelection.onchange = () => {
  appState.currentCategory = categorySelection.value;
    appState.currentIndex = 0;
    showQuote();

}

increaseFontBtn.onclick = () => {
    appState.fontSize += 0.1;
    showQuote();
}

decreaseFontBtn.onclick = () => {
    appState.fontSize -= 0.1;
    showQuote();
}

themeToggle.onchange = () => {
    if(themeToggle.checked){
    document.body.classList.add("dark-mode");
    document.body.style.backgroundColor = "#121212";
    }else{
    document.body.classList.remove("dark-mode");
    document.body.style.backgroundColor = "#f5f5f5";
    }
}

loadCategoryOptions();
showQuote();