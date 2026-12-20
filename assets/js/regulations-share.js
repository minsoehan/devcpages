document.addEventListener("DOMContentLoaded", () => {
    const prg = document.querySelectorAll('p strong:first-child');
    prg.forEach((e) => {
        e.addEventListener('click', () => {
            console.log("this is hit");
        });
    });
});
