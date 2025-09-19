
function learnMore() {
  alert("Welcome! Scroll down to explore our courses and facilities.");
}

function getInfo() {
  alert("Contact us at info@abcschool.com or call +977 9876543210 for enrollment.");
}


document.querySelectorAll('.link').forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
