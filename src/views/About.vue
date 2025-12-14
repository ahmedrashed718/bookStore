<template>
  <div class="container">
    <div class="about-content">
      <h1 class="text-center mb-4">About Bookish Bliss</h1>
        <p class="lead mb-4">
          Welcome to our comprehensive platform for exploring books and authors.
          We provide a rich experience for discovering literature and learning
          about the creative minds behind your favorite stories.
        </p>

        <div class="accordion" id="faqAccordion">
          <div class="accordion-item">
            <h2 class="accordion-header">
              <button
                class="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq1"
                aria-expanded="true"
                aria-controls="faq1"
              >
                What is this platform?
              </button>
            </h2>
            <div
              id="faq1"
              class="accordion-collapse collapse show"
              data-bs-parent="#faqAccordion"
            >
              <div class="accordion-body">
                This is a single-page application designed to help you explore
                books and authors. You can browse our collection, search for
                specific titles or authors, and view detailed information about
                each book and author.
              </div>
            </div>
          </div>

          <div class="accordion-item">
            <h2 class="accordion-header">
              <button
                class="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq2"
                aria-expanded="false"
                aria-controls="faq2"
              >
                How do I search for books?
              </button>
            </h2>
            <div
              id="faq2"
              class="accordion-collapse collapse"
              data-bs-parent="#faqAccordion"
            >
              <div class="accordion-body">
                You can search for books by title using the search bar on the
                Books page. Additionally, you can filter books by author to
                find all works by a specific writer.
              </div>
            </div>
          </div>

          <div class="accordion-item">
            <h2 class="accordion-header">
              <button
                class="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq3"
                aria-expanded="false"
                aria-controls="faq3"
              >
                Can I manage books and authors?
              </button>
            </h2>
            <div
              id="faq3"
              class="accordion-collapse collapse"
              data-bs-parent="#faqAccordion"
            >
              <div class="accordion-body">
                Yes! Administrators can access the admin dashboard to create,
                edit, and delete books and authors. This includes full CRUD
                (Create, Read, Update, Delete) functionality.
              </div>
            </div>
          </div>

          <div class="accordion-item">
            <h2 class="accordion-header">
              <button
                class="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq4"
                aria-expanded="false"
                aria-controls="faq4"
              >
                What information is available for each book?
              </button>
            </h2>
            <div
              id="faq4"
              class="accordion-collapse collapse"
              data-bs-parent="#faqAccordion"
            >
              <div class="accordion-body">
                Each book includes its title, publication year, author
                information, description, tags for categorization, and a cover
                image. This comprehensive information helps you discover and
                understand each work better.
              </div>
            </div>
          </div>

          <div class="accordion-item">
            <h2 class="accordion-header">
              <button
                class="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq5"
                aria-expanded="false"
                aria-controls="faq5"
              >
                How do I contact support?
              </button>
            </h2>
            <div
              id="faq5"
              class="accordion-collapse collapse"
              data-bs-parent="#faqAccordion"
            >
              <div class="accordion-body">
                For support inquiries, please use the contact information
                provided in the admin dashboard. Our team is here to help you
                with any questions or issues you may encounter.
              </div>
            </div>
          </div>
        </div>
    </div>
  </div>
</template>

<script setup>
// About page component
</script>

<style scoped>
.about-content {
  max-width: 800px;
  margin: 0 auto;
}

.accordion-item {
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
  overflow: hidden;
}

.accordion-button {
  background: #fff;
  color: #000;
  font-weight: 500;
  padding: 1.25rem;
}

.accordion-button:not(.collapsed) {
  background: #f5f3f0;
  color: #000;
}

.accordion-body {
  padding: 1.25rem;
  background: #fff;
  color: #374151;
  line-height: 1.7;
}
</style>

