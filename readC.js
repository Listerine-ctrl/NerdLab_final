const comicItems = document.querySelectorAll('.comic-item');

comicItems.forEach(item => {
  item.addEventListener('click', () => {
    const title = item.getAttribute('data-title');
    const cover = item.getAttribute('data-cover');

    let readingList = JSON.parse(localStorage.getItem('startedComics')) || [];

    readingList = [{ title, cover }, ...readingList.filter(c => c.title !== title)];
    readingList = readingList.slice(0, 3);

    localStorage.setItem('startedComics', JSON.stringify(readingList));
  });
});



