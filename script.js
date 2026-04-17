
console.log("JS läuft!");


const items = document.querySelectorAll('.special-item');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.2
});

items.forEach(item => observer.observe(item));

document.querySelectorAll('a[href="#call-highlight"]').forEach(btn => {
    btn.addEventListener('click', () => {
        const el = document.getElementById('call-highlight');
        el.classList.add('flash');
        setTimeout(() => el.classList.remove('flash'), 4000);
    });
});