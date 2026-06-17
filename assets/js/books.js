// assets/js/books.js

let allBooks = [];
let filteredBooks = [];
const itemsPerPage = 8;
let currentPage = 1;

document.addEventListener('DOMContentLoaded', async () => {
    // Show skeletons
    const skeletons = utils.generateSkeletonTableRow().repeat(8);
    document.getElementById('booksContainer').innerHTML = skeletons;

    try {
        const books = await api.getBooks();
        if (books.error) {
            throw new Error(books.error);
        }
        allBooks = books;
        filteredBooks = [...allBooks];

        // Populate Categories
        const categories = [...new Set(allBooks.map(b => b.Category))].filter(Boolean);
        const catFilter = document.getElementById('categoryFilter');
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat;
            option.textContent = cat;
            catFilter.appendChild(option);
        });

        // Check URL for search query from Home page
        const query = utils.getUrlParam('q');
        if (query) {
            document.getElementById('searchInput').value = query;
        }

        applyFilters();

        // Event Listeners
        document.getElementById('searchInput').addEventListener('input', applyFilters);
        document.getElementById('categoryFilter').addEventListener('change', applyFilters);
        document.getElementById('resetBtn').addEventListener('click', () => {
            document.getElementById('searchInput').value = '';
            document.getElementById('categoryFilter').value = '';
            applyFilters();
        });

    } catch (error) {
        console.error("Error loading books:", error);
        document.getElementById('booksContainer').innerHTML = '<div class="col-12 text-center text-danger"><p>Failed to load books. Please check backend connection.</p></div>';
    }
});

function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;

    filteredBooks = allBooks.filter(book => {
        const matchSearch = (book['Book Name'] && book['Book Name'].toLowerCase().includes(searchTerm)) ||
                            (book.Author && book.Author.toLowerCase().includes(searchTerm)) ||
                            (book.ISBN && String(book.ISBN).toLowerCase().includes(searchTerm));
        const matchCategory = category === '' || book.Category === category;
        
        return matchSearch && matchCategory;
    });

    currentPage = 1;
    renderBooks();
}

function renderBooks() {
    const container = document.getElementById('booksContainer');
    document.getElementById('showingCount').textContent = filteredBooks.length;
    
    if (filteredBooks.length === 0) {
        container.innerHTML = '<div class="col-12 text-center my-5"><h4 class="text-muted">No books found matching your criteria.</h4></div>';
        document.getElementById('paginationNav').style.display = 'none';
        return;
    }

    // Pagination logic
    const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentBooks = filteredBooks.slice(startIndex, endIndex);

    container.innerHTML = currentBooks.map(utils.generateBookTableRow).join('');

    if (typeof initTilt === 'function') initTilt();
    if (typeof initScrollObserver === 'function') initScrollObserver();

    renderPagination(totalPages);
}

function renderPagination(totalPages) {
    const nav = document.getElementById('paginationNav');
    const ul = document.getElementById('paginationContainer');
    ul.innerHTML = '';

    if (totalPages <= 1) {
        nav.style.display = 'none';
        return;
    }

    nav.style.display = 'block';

    // Prev Button
    ul.innerHTML += `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" aria-label="Previous" onclick="changePage(${currentPage - 1}); return false;">
                <span aria-hidden="true">&laquo;</span>
            </a>
        </li>
    `;

    // Pages
    for (let i = 1; i <= totalPages; i++) {
        ul.innerHTML += `
            <li class="page-item ${currentPage === i ? 'active' : ''}">
                <a class="page-link" href="#" onclick="changePage(${i}); return false;">${i}</a>
            </li>
        `;
    }

    // Next Button
    ul.innerHTML += `
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" aria-label="Next" onclick="changePage(${currentPage + 1}); return false;">
                <span aria-hidden="true">&raquo;</span>
            </a>
        </li>
    `;
}

function changePage(page) {
    const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        renderBooks();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}
