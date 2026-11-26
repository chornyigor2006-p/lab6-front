const downloadBtn = document.getElementById('download-btn');
const statusMsg = document.getElementById('status-msg');
const userCard = document.getElementById('user-card');

const userPicture = document.getElementById('user-picture');
const userName = document.getElementById('user-name');
const userCell = document.getElementById('user-cell');
const userCity = document.getElementById('user-city');
const userCountry = document.getElementById('user-country');

const API_URL = 'https://randomuser.me/api';

downloadBtn.addEventListener('click', () => {
    statusMsg.textContent = 'Завантаження даних...';
    downloadBtn.disabled = true;

    fetch(API_URL)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`Помилка HTTP: ${response.status}`);
            }
            return response.json(); 
        })
        .then((data) => {
            const user = data.results[0];

            userPicture.src = user.picture.large;
            userName.textContent = `${user.name.title} ${user.name.first} ${user.name.last}`;
            userCell.textContent = user.cell;
            userCity.textContent = user.location.city;
            userCountry.textContent = user.location.country;

            userCard.classList.remove('hidden');
            statusMsg.textContent = 'Дані успішно отримано!';
        })
        .catch((error) => {
            console.error('Помилка під час отримання даних:', error);
            statusMsg.textContent = 'Не вдалося завантажити дані. Перевірте з’єднання.';
        })
        .finally(() => {
            downloadBtn.disabled = false;
        });
});