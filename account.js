// Get elements
const profilePicture = document.getElementById('profilePicture');
const profileName = document.getElementById('profileName');
const avatarPopup = document.getElementById('avatarPopup');
const gradeBox = document.querySelector('.grade-letter');
const avatars = document.querySelectorAll('.avatar');

// Load current logged-in user
const currentUsername = localStorage.getItem('currentUser');
let currentUser = JSON.parse(localStorage.getItem('user'));

// Set username and avatar on page load
if (currentUser && currentUser.username === currentUsername) {
  profileName.innerText = currentUser.username;
  profilePicture.style.backgroundImage = `url('pictures/${currentUser.avatar || 'pfp1.jpg'}')`;
  gradeBox.innerText = currentUser.grade || 'F';
} else {
  profileName.innerText = 'User';
  profilePicture.style.backgroundImage = `url('pictures/pfp1.jpg')`;
}

// Show/hide avatar popup
profilePicture.addEventListener('click', () => {
  avatarPopup.style.display = avatarPopup.style.display === 'flex' ? 'none' : 'flex';
  avatarPopup.style.flexDirection = 'column';
});

// Handle avatar selection
avatars.forEach(avatar => {
  avatar.addEventListener('click', () => {
    const avatarFile = avatar.getAttribute('data-avatar');
    profilePicture.style.backgroundImage = `url('pictures/${avatarFile}')`;
    avatarPopup.style.display = 'none';

    if (currentUser) {
      currentUser.avatar = avatarFile;
      localStorage.setItem('user', JSON.stringify(currentUser));
      localStorage.setItem('currentUser', currentUser.username); // keep synced
    }
  });
});

const booksGrid = document.querySelector('.books-grid');
const startedComics = JSON.parse(localStorage.getItem('startedComics')) || [];

booksGrid.innerHTML = ''; // clear default

startedComics.forEach(comic => {
  const item = document.createElement('div');
  item.classList.add('book-item');

  const cover = document.createElement('div');
  cover.classList.add('book-cover');
  cover.style.backgroundImage = `url('${comic.cover}')`;

  const label = document.createElement('p');
  label.classList.add('book-title');
  label.innerText = comic.title;

  item.appendChild(cover);
  item.appendChild(label);
  booksGrid.appendChild(item);
});





const logoutBtn = document.getElementById('logoutBtn');
const logoutPopup = document.getElementById('logoutPopup');
const confirmLogout = document.getElementById('confirmLogout');
const cancelLogout = document.getElementById('cancelLogout');

// Show popup when logout clicked
logoutBtn.addEventListener('click', (e) => {
  e.preventDefault(); // prevent default redirect
  logoutPopup.style.display = 'flex';
});

// Confirm logout
confirmLogout.addEventListener('click', () => {
  localStorage.removeItem('currentUser');
  window.location.href = 'index.html';
});

// Cancel logout
cancelLogout.addEventListener('click', () => {
  logoutPopup.style.display = 'none';
});




