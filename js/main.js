// Foodieland page interactions: category filtering, save buttons and newsletter feedback.
document.addEventListener('DOMContentLoaded', () => {
  const categoryLinks = document.querySelectorAll('.category-card[data-category]');
  const recipeItems = document.querySelectorAll('.recipe-item');
  const filterNote = document.getElementById('filterNote');

  categoryLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const category = link.dataset.category;
      let visibleCount = 0;
      recipeItems.forEach((item) => {
        const matches = item.dataset.category === category;
        item.classList.toggle('d-none', !matches);
        if (matches) visibleCount += 1;
      });
      filterNote.textContent = `${category} recipes`;
      document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
      if (!visibleCount) filterNote.textContent = `No ${category.toLowerCase()} recipes are available yet.`;
    });
  });

  document.querySelectorAll('.like-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const liked = button.classList.toggle('is-liked');
      button.setAttribute('aria-pressed', String(liked));
      button.innerHTML = liked ? '<i class="fa-solid fa-heart"></i>' : '<i class="fa-regular fa-heart"></i>';
    });
  });

  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('emailInput');
    if (email.checkValidity()) {
      document.getElementById('formMessage').textContent = 'Thank you for subscribing!';
      newsletterForm.reset();
    } else {
      email.reportValidity();
    }
  });
});
