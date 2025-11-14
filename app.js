document.addEventListener('DOMContentLoaded', () => {
    const homeScreen = document.getElementById('home-screen');
    const cardListScreen = document.getElementById('card-list-screen');
    const cardDetailScreen = document.getElementById('card-detail-screen');

    const searchInput = document.getElementById('search-input');
    const clearSearchButton = document.getElementById('clear-search');
    const categoryButtons = document.querySelectorAll('.category-button');
    const backToHomeButton = document.getElementById('back-to-home');
    const backToListButton = document.getElementById('back-to-list');
    const backToHomeFromDetailButton = document.getElementById('back-to-home-from-detail');

    const backToHomeButtonBottom = document.getElementById('back-to-home-bottom');
    const backToListButtonBottom = document.getElementById('back-to-list-bottom');
    const backToHomeFromDetailButtonBottom = document.getElementById('back-to-home-from-detail-bottom');

    const cardListContainer = document.getElementById('card-list');
    const cardListTitle = document.getElementById('card-list-title');
    const cardNameTitle = document.getElementById('card-name');
    const cardImage = document.getElementById('card-image');
    
    const uprightMeaningContainer = document.getElementById('upright-meaning');
    const reversedMeaningContainer = document.getElementById('reversed-meaning');
    const tabButtons = document.querySelectorAll('.tab-button');

    const allCards = Object.keys(taroData);
    let lastCategory = '';

    const majorArcana = ["Шут", "Маг", "Жрица", "Императрица", "Император", "Жрец", "Влюбленные", "Колесница", "Сила", "Отшельник", "Колесо фортуны", "Справедливость", "Повешенный", "Смерть", "Умеренность", "Дьявол", "Башня", "Звезда", "Луна", "Солнце", "Суд", "Мир"];
    const wands = ["Туз жезлов", "Король жезлов", "Королева Жезлов", "Рыцарь Жезлов", "Паж Жезлов", "Двойка Жезлов", "Тройка Жезлов", "Четверка Жезлов", "Пятерка Жезлов", "Шестерка Жезлов", "Семерка Жезлов", "Восьмерка Жезлов", "Девятка Жезлов", "Десятка Жезлов"];
    const cups = ["Туз Кубков", "Король Кубков", "Королева Кубков", "Рыцарь Кубков", "Паж Кубков", "Двойка Кубков", "Тройка Кубков", "Четверка Кубков", "Пятерка Кубков", "Шестерка Кубков", "Семерка Кубков", "Восьмерка Кубков", "Девятка Кубков", "Десятка Кубков"];
    const swords = ["Туз Мечей", "Король Мечей", "Королева Мечей", "Рыцарь Мечей", "Паж Мечей", "Двойка Мечей", "Тройка Мечей", "Четверка Мечей", "Пятерка Мечей", "Шестерка Мечей", "Семерка Мечей", "Восьмерка Мечей", "Девятка Мечей", "Десятка Мечей"];
    const pentacles = ["Туз Пентаклей", "Король Пентаклей", "Королева Пентаклей", "Рыцарь Пентаклей", "Паж Пентаклей", "Двойка Пентаклей", "Тройка Пентаклей", "Четверка Пентаклей", "Пятерка Пентаклей", "Шестерка Пентаклей", "Семерка Пентаклей", "Восьмерка Пентаклей", "Девятка Пентаклей", "Десятка Пентаклей"];

    const categories = {
        major: { title: 'Старшие арканы', cards: majorArcana },
        wands: { title: 'Жезлы', cards: wands },
        cups: { title: 'Кубки', cards: cups },
        swords: { title: 'Мечи', cards: swords },
        pentacles: { title: 'Пентакли', cards: pentacles }
    };

    function showScreen(screen) {
        homeScreen.classList.add('hidden');
        cardListScreen.classList.add('hidden');
        cardDetailScreen.classList.add('hidden');
        screen.classList.remove('hidden');
    }

    function getCategoryByCardName(cardName) {
        if (majorArcana.includes(cardName)) return 'major';
        if (wands.includes(cardName)) return 'wands';
        if (cups.includes(cardName)) return 'cups';
        if (swords.includes(cardName)) return 'swords';
        if (pentacles.includes(cardName)) return 'pentacles';
        return '';
    }

    function renderCardList(cards, title) {
        cardListContainer.innerHTML = '';
        cardListTitle.textContent = title;
        cards.forEach(cardName => {
            const cardItem = document.createElement('div');
            const category = getCategoryByCardName(cardName);
            cardItem.className = `card-item cat-${category}`;
            cardItem.textContent = cardName;
            cardItem.dataset.cardName = cardName;
            cardListContainer.appendChild(cardItem);
        });
    }

    function renderCardDetail(cardName) {
        const card = taroData[cardName];
        if (!card) return;

        cardNameTitle.textContent = cardName;

        const imageName = imageMap[cardName];
        if (imageName) {
            cardImage.src = `images/${imageName}`;
            cardImage.style.display = 'block';
        } else {
            cardImage.style.display = 'none';
        }
        
        const upright = card['прямое положение'];
        const reversed = card['перевернутое положение'];

        let uprightHTML = '';
        for (const key in upright) {
            uprightHTML += `<h4>${key}</h4><p>${upright[key]}</p>`;
        }
        uprightMeaningContainer.innerHTML = uprightHTML;

        let reversedHTML = '';
        for (const key in reversed) {
            reversedHTML += `<h4>${key}</h4><p>${reversed[key]}</p>`;
        }
        reversedMeaningContainer.innerHTML = reversedHTML;

        // Set default tab
        cardImage.classList.remove('flipped');
        document.querySelector('.tab-button[data-tab="upright"]').classList.add('active');
        document.querySelector('.tab-button[data-tab="reversed"]').classList.remove('active');
        uprightMeaningContainer.classList.remove('hidden');
        reversedMeaningContainer.classList.add('hidden');
    }

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tab = button.dataset.tab;

            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            if (tab === 'upright') {
                cardImage.classList.remove('flipped');
                uprightMeaningContainer.classList.remove('hidden');
                reversedMeaningContainer.classList.add('hidden');
            } else {
                cardImage.classList.add('flipped');
                uprightMeaningContainer.classList.add('hidden');
                reversedMeaningContainer.classList.remove('hidden');
            }
        });
    });

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.dataset.category;
            lastCategory = category;
            const { title, cards } = categories[category];
            renderCardList(cards, title);
            showScreen(cardListScreen);
        });
    });

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        if (searchTerm.length > 0) {
            clearSearchButton.classList.remove('hidden');
            const filteredCards = allCards.filter(cardName => cardName.toLowerCase().includes(searchTerm));
            renderCardList(filteredCards, `Результаты поиска: ${searchTerm}`);
            showScreen(cardListScreen);
        } else {
            clearSearchButton.classList.add('hidden');
            showScreen(homeScreen);
        }
    });

    clearSearchButton.addEventListener('click', () => {
        searchInput.value = '';
        clearSearchButton.classList.add('hidden');
        showScreen(homeScreen);
    });

    cardListContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('card-item')) {
            const cardName = e.target.dataset.cardName;
            renderCardDetail(cardName);
            showScreen(cardDetailScreen);
        }
    });

    backToHomeButton.addEventListener('click', () => {
        showScreen(homeScreen);
        searchInput.value = '';
    });

    backToListButton.addEventListener('click', () => {
        showScreen(cardListScreen);
    });

    backToHomeFromDetailButton.addEventListener('click', () => {
        showScreen(homeScreen);
        searchInput.value = '';
    });

    backToHomeButtonBottom.addEventListener('click', () => {
        showScreen(homeScreen);
        searchInput.value = '';
    });

    backToListButtonBottom.addEventListener('click', () => {
        showScreen(cardListScreen);
    });

    backToHomeFromDetailButtonBottom.addEventListener('click', () => {
        showScreen(homeScreen);
        searchInput.value = '';
    });
});
