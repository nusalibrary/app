// assets/js/utils.js

const utils = {
    // Show loading spinner
    showLoader() {
        // Implementation depends on where loader is. For now we use SweetAlert
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                title: 'Loading...',
                allowOutsideClick: false,
                didOpen: () => {
                    Swal.showLoading();
                }
            });
        }
    },

    // Hide loader
    hideLoader() {
        if (typeof Swal !== 'undefined') {
            Swal.close();
        }
    },

    // Show success message
    showSuccess(message) {
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                icon: 'success',
                title: 'Success',
                text: message,
                timer: 2000,
                showConfirmButton: false
            });
        } else {
            alert(message);
        }
    },

    // Show error message
    showError(message) {
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: message
            });
        } else {
            alert(message);
        }
    },

    // Get URL Parameter
    getUrlParam(param) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(param);
    },

    // Generate Book Card HTML (used in index page)
    generateBookCard(book) {
        const isAvailable = book.Status === 'Available' || !book.Status;
        const statusBadge = isAvailable 
            ? '<span class="badge bg-success badge-status">Available</span>'
            : '<span class="badge bg-danger badge-status">Issued</span>';
            
        return `
            <div class="col-md-4 col-lg-3 mb-4">
                <div class="card h-100 book-card text-decoration-none text-reset pt-3" style="cursor: pointer;" onclick="window.location.href='book-details.html?id=${book['Book ID']}'">
                    ${statusBadge}
                    <div class="card-body d-flex flex-column mt-4">
                        <h5 class="card-title text-truncate" title="${book['Book Name']}">${book['Book Name']}</h5>
                        <p class="card-text text-muted mb-1">${book.Author}</p>
                        <p class="card-text small text-primary mb-auto">${book.Genre || book.Category || 'N/A'}</p>
                    </div>
                </div>
            </div>
        `;
    },

    // Generate Skeleton Card
    generateSkeletonCard() {
        return `
            <div class="col-md-4 col-lg-3 mb-4">
                <div class="card h-100 border-0 shadow-sm pt-4">
                    <div class="card-body mt-4">
                        <div class="skeleton skeleton-title"></div>
                        <div class="skeleton skeleton-text" style="width: 50%;"></div>
                        <div class="skeleton skeleton-text" style="width: 30%;"></div>
                    </div>
                </div>
            </div>
        `;
    },

    // Generate Book Table Row
    generateBookTableRow(book) {
        const isAvailable = book.Status === 'Available' || !book.Status;
        const statusClass = isAvailable ? 'text-success' : 'text-danger';
        const statusText = isAvailable ? 'Available' : 'Issued';

        return `
            <tr style="cursor: pointer;" onclick="window.location.href='book-details.html?id=${book['Book ID']}'">
                <td>${book['Book ID']}</td>
                <td class="fw-bold">${book['Book Name']}</td>
                <td>${book.Author}</td>
                <td>${book.Genre || book.Category || 'N/A'}</td>
                <td class="${statusClass} fw-bold">${statusText}</td>
            </tr>
        `;
    },

    // Generate Skeleton Table Row
    generateSkeletonTableRow() {
        return `
            <tr>
                <td><div class="skeleton skeleton-text"></div></td>
                <td><div class="skeleton skeleton-text"></div></td>
                <td><div class="skeleton skeleton-text"></div></td>
                <td><div class="skeleton skeleton-text"></div></td>
                <td><div class="skeleton skeleton-text"></div></td>
            </tr>
        `;
    }
};
