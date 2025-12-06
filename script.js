document.addEventListener('DOMContentLoaded', () => {
    console.log('Welcome to My First Simple Site!');
    
    // Simple interaction: Add a click event to the header
    const header = document.querySelector('header h1');
    header.addEventListener('click', () => {
        alert('Welcome to my site!');
    });
});
