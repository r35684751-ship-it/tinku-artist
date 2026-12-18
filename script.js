console.log("Welcome to Tinku Artist!");

document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function() {
        console.log("Page section opened");
    });
});