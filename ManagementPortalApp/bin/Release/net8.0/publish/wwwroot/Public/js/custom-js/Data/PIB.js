const modals = document.querySelectorAll('.modal');

modals.forEach(modal => {
    modal.addEventListener('show.bs.modal', (e) => {
        const openedModals = document.querySelectorAll('.modal.show');
        openedModals.forEach(openModal => {
            openModal.style.zIndex = 1040 + (10 * (openedModals.length + 1)); // Adjust stacking
        });
    });

    modal.addEventListener('hidden.bs.modal', () => {
        const backdrop = document.querySelector('.modal-backdrop');
        if (document.querySelectorAll('.modal.show').length === 0 && backdrop) {
            backdrop.remove(); // Clean up backdrops if no modals are left open
        }
    });
});
