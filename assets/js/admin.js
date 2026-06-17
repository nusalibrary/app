// assets/js/admin.js

// Check auth
if(localStorage.getItem('adminAuth') !== 'true') {
    window.location.href = '../admin-login.html';
}

function adminLogout() {
    localStorage.removeItem('adminAuth');
    window.location.href = '../admin-login.html';
}

// Generate Sidebar
function renderSidebar() {
    const currentPath = window.location.pathname.split('/').pop();
    const sidebarHTML = `
        <div class="p-4">
            <h4 class="fw-bold text-primary mb-4">
                <i class="fa-solid fa-shield-halved me-2"></i>Admin
            </h4>
            <ul class="nav flex-column">
                <li class="nav-item">
                    <a class="nav-link ${currentPath === 'dashboard.html' ? 'active' : ''}" href="dashboard.html">
                        <i class="fa-solid fa-chart-pie"></i> Dashboard
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link ${currentPath === 'books.html' ? 'active' : ''}" href="books.html">
                        <i class="fa-solid fa-book"></i> Books
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link ${currentPath === 'members.html' ? 'active' : ''}" href="members.html">
                        <i class="fa-solid fa-users"></i> Members
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link ${currentPath === 'issues.html' ? 'active' : ''}" href="issues.html">
                        <i class="fa-solid fa-handshake"></i> Issues & Returns
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link ${currentPath === 'carousel.html' ? 'active' : ''}" href="carousel.html">
                        <i class="fa-solid fa-images"></i> Carousel
                    </a>
                </li>
                <li class="nav-item mt-4">
                    <a class="nav-link text-danger" href="#" onclick="adminLogout()">
                        <i class="fa-solid fa-sign-out-alt"></i> Logout
                    </a>
                </li>
                <li class="nav-item mt-2">
                    <a class="nav-link text-muted" href="../index.html" target="_blank">
                        <i class="fa-solid fa-external-link-alt"></i> Public Site
                    </a>
                </li>
            </ul>
        </div>
    `;

    document.getElementById('adminSidebar').innerHTML = sidebarHTML;
}

document.addEventListener('DOMContentLoaded', () => {
    if(document.getElementById('adminSidebar')) {
        renderSidebar();
    }
});

// Utility to render table empty state
function renderEmptyTable(colspan, message) {
    return `<tr><td colspan="${colspan}" class="text-center text-muted py-4">${message}</td></tr>`;
}
