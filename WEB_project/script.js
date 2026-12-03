
const questions = [
    {
        question: "Millainen olisi täydellinen vapaapäiväsi?",
        options: [
            { text: "Seikkailu ja liikuntaa ulkona", dog: "husky" },
            { text: "Rentoutumista ja herkuttelua", dog: "mopsi" },
            { text: "Aikaa läheisten kanssa", dog: "pitbull" }
        ]
    },
    {
        question: "Miten toimit haastavassa tilanteessa?",
        options: [
            { text: "En luovuta helposti", dog: "pitbull" },
            { text: "Yritän löytää hauskan puolen", dog: "mopsi" },
            { text: "Lähden rohkeasti kokeilemaan", dog: "husky" }
        ]
    },
    {
        question: "Mikä kuvaa parhaiten luonnettasi?",
        options: [
            { text: "Uskollinen ja suojeleva", dog: "pitbull" },
            { text: "Leikkisä ja iloinen", dog: "mopsi" },
            { text: "Itsenäinen ja energinen", dog: "husky" }
        ]
    },
    {
        question: "Minkä roolin valitsisit fantasiaseikkailussa?",
        options: [
            { text: "Uskollinen soturi", dog: "pitbull" },
            { text: "Hauska hovinarri", dog: "mopsi" },
            { text: "Erämaan tutkimusmatkailija", dog: "husky" }
        ]
    },
    {
        question: "Mikä on sinulle tärkeintä?",
        options: [
            { text: "Ystävyys ja uskollisuus", dog: "pitbull" },
            { text: "Ilo ja elämän pienet nautinnot", dog: "mopsi" },
            { text: "Vapaus ja uudet kokemukset", dog: "husky" }
        ]
    }
];

let currentQuestionIndex = 0;
let selectedDog = null;

let scores = {
    pitbull: 0,
    mopsi: 0,
    husky: 0
};

const dogResults = {
    pitbull: {
        title: "Olet pitbull!",
        description: "Olet uskollinen, rohkea ja pidät läheisistäsi huolta. Sinussa on vahvan seikkailijan ainesta!"
    },
    mopsi: {
        title: "Olet mopsi!",
        description: "Olet iloinen, leikkisä ja osaat nauttia elämästä. Tuot ympärillesi huumoria ja hyvää tunnelmaa!"
    },
    husky: {
        title: "Olet husky!",
        description: "Olet energinen, itsenäinen ja utelias. Kaipaat vapautta ja uusia seikkailuja!"
    }
};


// Ladataan kysymys ja vastausvaihtoehdot
function loadQuestion() {
    const question = questions[currentQuestionIndex];

    document.getElementById('question').innerText = question.question;

    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';

    question.options.forEach(option => {
        const optionElement = document.createElement('button');

        optionElement.classList.add(
            'list-group-item',
            'list-group-item-action',
            'quiz-option'
        );

        optionElement.innerText = option.text;
        optionElement.dataset.dog = option.dog;

        optionElement.onclick = () => checkAnswer(option.dog);

        optionsContainer.appendChild(optionElement);
    });

    selectedDog = null;

    document.getElementById('next-button').disabled = true;
    document.getElementById('next-button').innerText = "Seuraava kysymys";
}


// Tallennetaan valittu vastaus
function checkAnswer(selected) {
    selectedDog = selected;

    document.querySelectorAll('.quiz-option').forEach(option => {
        option.classList.remove('active');

        if (option.dataset.dog === selected) {
            option.classList.add('active');
        }
    });

    document.getElementById('next-button').disabled = false;
}


// Näytetään lopputulos
function showResult() {
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('result').style.display = 'block';

    const sortedDogs = Object.keys(scores).sort(
        (a, b) => scores[b] - scores[a]
    );

    const first = sortedDogs[0];
    const second = sortedDogs[1];

    // Jos kaksi koiraa ovat tasoissa kärjessä, näytetään molemmat
    if (scores[first] === scores[second]) {

        document.getElementById('result-title').innerText =
            dogResults[first].title + " ja " + dogResults[second].title;

        document.getElementById('result-description').innerText =
            dogResults[first].description + " " +
            dogResults[second].description;

    } else {

        // Muussa tapauksessa näytetään vain eniten pisteitä saanut koira
        document.getElementById('result-title').innerText =
            dogResults[first].title;

        document.getElementById('result-description').innerText =
            dogResults[first].description;
    }
}


// Siirrytään seuraavaan kysymykseen
function nextQuestion() {

    if (selectedDog === null) {
        return;
    }

    // Lisätään piste vasta valitulle koiralle
    scores[selectedDog]++;

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}


// Seuraava kysymys -painike
document.getElementById('next-button').addEventListener('click', nextQuestion);


// Testin uudelleenaloitus
document.getElementById('retry-button').addEventListener('click', () => {
    location.reload();
});


// Käynnistetään testi
loadQuestion();
