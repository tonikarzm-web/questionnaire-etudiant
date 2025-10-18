const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Observer les sections et titres
    document.querySelectorAll('section, h2').forEach(el => {
      observer.observe(el);
    });

    // Barre de progression
    window.addEventListener('scroll', () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      document.querySelector('.progress-bar').style.width = scrolled + '%';
    });

    // Bouton retour en haut
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    // Validation du formulaire
    document.getElementById('questionnaireForm').addEventListener('submit', function(e) {
      e.preventDefault();
      
      const message = document.getElementById('message');
      message.textContent = "✅ Merci ! Vos réponses ont été enregistrées avec succès.";
      message.className = 'success show';
      
      // Animation de confirmation
      this.style.transform = 'scale(0.98)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 200);
      
      // Redirection simulée après 2 secondes
      setTimeout(() => {
        message.innerHTML = "🔄 Redirection vers la page d'accueil...";
      }, 2000);
    });

    // Marquer les sections complétées
    document.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('change', function() {
        const section = this.closest('section');
        const inputsInSection = section.querySelectorAll('input, textarea');
        const filledInputs = Array.from(inputsInSection).filter(input => {
          if (input.type === 'radio' || input.type === 'checkbox') {
            const name = input.getAttribute('name');
            return document.querySelector(`input[name="${name}"]:checked`);
          }
          return input.value.trim() !== '';
        });
        
        if (filledInputs.length > 0) {
          section.classList.add('completed');
        }
      });
    });

    // Effet de focus amélioré
    document.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('focus', function() {
        this.parentElement.style.background = '#e6f0ff';
        this.parentElement.style.borderColor = 'var(--primary)';
      });
      
      input.addEventListener('blur', function() {
        this.parentElement.style.background = '';
        this.parentElement.style.borderColor = '';
      });
    });
    document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("questionnaireForm");
  const message = document.getElementById("message");

  form.addEventListener("submit", async function (e) {
    e.preventDefault(); // Empêche le rechargement de la page

    // Récupérer les données du formulaire
    const formData = new FormData(form);

    // Envoi des données à SheetMonkey
    try {
      const response = await fetch("https://api.sheetmonkey.io/form/2x9yHGEyZdmVr3xzAR3L4D", {
        method: "POST",
        body: formData
      });

      if (response.ok) {
        message.textContent = "✅ Vos réponses ont été envoyées avec succès !";
        message.style.color = "green";
        form.reset();
      } else {
        message.textContent = "❌ Erreur lors de l'envoi. Réessayez plus tard.";
        message.style.color = "red";
      }
    } catch (error) {
      message.textContent = "⚠️ Une erreur s'est produite : " + error.message;
      message.style.color = "red";
    }
  });
});
