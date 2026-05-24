 // ── STEP 1: YOUR PERSONAL INFORMATION 
 
const info = {
  name:     "Sidhanta Parida",                       
  initials: "SP",                              
  role:     "Student & Aspiring Professional", 
  email:    "sidhantaparida8169@email.com",              
  phone:    "+91 8169283282",                 
  location: "Berhmapur, Odisha, India",      
  linkedin: "https://www.linkedin.com/in/sidhanta-parida-undefined-181080387/",  
};
  
document.getElementById('hero-name').textContent     = info.name;
document.getElementById('initials').textContent      = info.initials;
document.getElementById('hero-badge').textContent    = info.role;
document.getElementById('footer-name').textContent   = info.name; 
document.getElementById('contact-email').textContent    = info.email;
document.getElementById('contact-phone').textContent    = info.phone;
document.getElementById('contact-location').textContent = info.location;
document.getElementById('contact-linkedin').textContent = info.linkedin;

// ── STEP 3: SCROLL REVEAL ANIMATION 

const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
 
  entries.forEach(entry => {
    // Loop through each watched element
 
    if (entry.isIntersecting) {
    
      entry.target.classList.add('visible');
      // Add the "visible" class → CSS makes it fade in and slide up
 
      observer.unobserve(entry.target);
      // Stop watching this element — it's already revealed, no need to watch again
    }
  });
 
}, { threshold: 0.12 });

reveals.forEach(el => observer.observe(el));

// ── STEP 4: ACTIVE NAVIGATION HIGHLIGHT 
 
const sections = document.querySelectorAll('section[id]');

const navLinks = document.querySelectorAll('.sidebar a');
 
window.addEventListener('scroll', () => { 
  let current = '';
 
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) {
    
      current = s.id;
    }
  });
 
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'var(--gold)'  
      : '';            
  });
});
 
 
// ── STEP 5: CONTACT FORM SUBMIT HANDLER 
function handleSubmit(e) {
  // e = the form submit event
 
  e.preventDefault(); 
  const btn = e.target.querySelector('button[type=submit]');
 
  btn.textContent = 'Message Sent ✓';
 
  btn.style.background = '#2d7a4a';
 
  btn.style.color = '#fff';
 
  setTimeout(() => {
 
    btn.textContent = 'Send Message →'; 
    btn.style.background = '';           
    btn.style.color = '';               
 
    e.target.reset();
    // Clear all text from form fields
 
  }, 3000);
  // 3000 milliseconds = 3 seconds
}
 