const scrapeBtn = document.getElementById('scrapeBtn');
const menuUrlInput = document.getElementById('menuUrl');
const resultTableBody = document.querySelector('#resultTable tbody');

// Relative backend URL
const BACKEND_URL = '/scrape';

scrapeBtn.addEventListener('click', async () => {
    const url = menuUrlInput.value.trim();
    if (!url) {
        alert('Please enter a menu URL!');
        return;
    }

    resultTableBody.innerHTML = '<tr><td colspan="2">Scraping images...</td></tr>';

    try {
        const response = await fetch(BACKEND_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url })
        });

        const data = await response.json();

        if (data.error) {
            resultTableBody.innerHTML = `<tr><td colspan="2" style="color:red">${data.error}</td></tr>`;
            return;
        }

        if (!data.images || data.images.length === 0) {
            resultTableBody.innerHTML = '<tr><td colspan="2">No images found.</td></tr>';
            return;
        }

        resultTableBody.innerHTML = '';
        data.images.forEach(imgUrl => {
            const row = document.createElement('tr');

            // Image cell
            const imgCell = document.createElement('td');
            if (imgUrl === 'no image found') {
                imgCell.textContent = 'No image found';
            } else {
                const img = document.createElement('img');
                img.src = imgUrl;
                img.alt = 'Menu Image';
                img.style.maxWidth = '150px';
                imgCell.appendChild(img);
            }

            // URL cell
            const urlCell = document.createElement('td');
            if (imgUrl === 'no image found') {
                urlCell.textContent = '-';
            } else {
                const link = document.createElement('a');
                link.href = imgUrl;
                link.textContent = imgUrl;
                link.target = '_blank';
                urlCell.appendChild(link);
            }

            row.appendChild(imgCell);
            row.appendChild(urlCell);
            resultTableBody.appendChild(row);
        });

    } catch (err) {
        resultTableBody.innerHTML = `<tr><td colspan="2" style="color:red">Error: ${err.message}</td></tr>`;
    }
});
