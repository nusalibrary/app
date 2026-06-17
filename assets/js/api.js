// assets/js/api.js

// Replace this with the actual deployed Google Apps Script Web App URL
const API_URL = 'https://script.google.com/macros/s/AKfycby2kOffC33CcuJaOTGoiboO6P8DhJlTi26yg1hsm_IYtspMPpa2zN0IJDThZKu_4NZF6A/exec';

const api = {
    // Helper for GET requests
    async get(action, params = {}) {
        try {
            const url = new URL(API_URL);
            url.searchParams.append('action', action);
            for (const key in params) {
                url.searchParams.append(key, params[key]);
            }
            
            const response = await fetch(url);
            if (!response.ok) throw new Error('Network response was not ok');
            return await response.json();
        } catch (error) {
            console.error(`Error in GET ${action}:`, error);
            throw error;
        }
    },

    // Helper for POST requests
    async post(action, data) {
        try {
            const url = new URL(API_URL);
            url.searchParams.append('action', action);
            
            const response = await fetch(url, {
                method: 'POST',
                // Using text/plain to avoid CORS preflight issues with Google Apps Script
                headers: {
                    'Content-Type': 'text/plain;charset=utf-8',
                },
                body: JSON.stringify(data)
            });
            
            if (!response.ok) throw new Error('Network response was not ok');
            return await response.json();
        } catch (error) {
            console.error(`Error in POST ${action}:`, error);
            throw error;
        }
    },

    // --- Specific API Calls ---

    getBooks: () => api.get('getBooks'),
    getMembers: () => api.get('getMembers'),
    getIssuedBooks: () => api.get('getIssuedBooks'),
    getCarousel: () => api.get('getCarousel'),
    getDashboardStats: () => api.get('getDashboardStats'),

    adminLogin: (data) => api.post('adminLogin', data),

    addBook: (data) => api.post('addBook', data),
    editBook: (data) => api.post('editBook', data),
    deleteBook: (id) => api.post('deleteBook', { id }),

    addMember: (data) => api.post('addMember', data),
    editMember: (data) => api.post('editMember', data),
    deleteMember: (id) => api.post('deleteMember', { id }),

    issueBook: (data) => api.post('issueBook', data),
    returnBook: (data) => api.post('returnBook', data),

    addCarousel: (data) => api.post('addCarousel', data),
    editCarousel: (data) => api.post('editCarousel', data),
    deleteCarousel: (id) => api.post('deleteCarousel', { id })
};
