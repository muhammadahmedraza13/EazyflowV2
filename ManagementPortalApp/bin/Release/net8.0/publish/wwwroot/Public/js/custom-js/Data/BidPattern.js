const toggleBtn = document.getElementById('show');
const myTable = document.getElementById('table');

toggleBtn.addEventListener('click', () => {
    myTable.classList.toggle('d-none');
    toggleBtn.textContent = myTable.classList.contains('d-none')
        ? 'Show Table'
        : 'Hide Table';
});