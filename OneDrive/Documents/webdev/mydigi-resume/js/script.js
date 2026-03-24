$(document).ready(function() {
  // jQuery Button Click Event Handler
  $('#downloadBtn').click(function() {
    // Show/hide alert message
    $('.alert').fadeIn().delay(3000).fadeOut();

    // Log to console
    console.log('Download Resume button clicked!');

    // Add visual feedback
    $(this).addClass('btn-success').removeClass('btn-primary');
    setTimeout(() => {
      $(this).removeClass('btn-success').addClass('btn-primary');
    }, 2000);
  });

  // Handle modal trigger dynamically with jQuery
  $('.openModal').click(function() {
    var projectId = $(this).data('project');
    var modal = $('#projectModal');
    var modalTitle = modal.find('.modal-title');
    var modalBody = modal.find('#projectContent');

    // Clear previous content
    modalBody.empty();

    // Load project content based on project ID
    switch(projectId) {
      case 1:
        modalTitle.text('Event Management System');
        modalBody.html(`
          <div class="row">
            <div class="col-md-6">
              <img src="images/project1.jpg" class="img-fluid rounded mb-3" alt="Event Management System">
            </div>
            <div class="col-md-6">
              <h5>Project Overview</h5>
              <p>A comprehensive event management platform for organizing and managing events efficiently. Features include event creation, attendee management, scheduling, and notifications.</p>
              <h6>Technologies Used:</h6>
              <span class="badge bg-primary me-1">Java</span>
              <span class="badge bg-success me-1">Spring Boot</span>
              <span class="badge bg-info me-1">MySQL</span>
              <span class="badge bg-warning me-1">Bootstrap</span>
            </div>
          </div>
        `);
        break;
      case 2:
        modalTitle.text('Personal Portfolio');
        modalBody.html(`
          <div class="row">
            <div class="col-md-6">
              <img src="images/project2.jpg" class="img-fluid rounded mb-3" alt="Personal Portfolio">
            </div>
            <div class="col-md-6">
              <h5>Project Overview</h5>
              <p>A responsive portfolio website showcasing my projects, skills, and experience. Built with modern web technologies and featuring smooth animations and interactive elements.</p>
              <h6>Technologies Used:</h6>
              <span class="badge bg-primary me-1">HTML5</span>
              <span class="badge bg-success me-1">CSS3</span>
              <span class="badge bg-info me-1">JavaScript</span>
              <span class="badge bg-warning me-1">Bootstrap</span>
              <span class="badge bg-danger me-1">jQuery</span>
            </div>
          </div>
        `);
        break;
      case 3:
        modalTitle.text('E-Commerce Platform');
        modalBody.html(`
          <div class="row">
            <div class="col-md-6">
              <img src="images/project3.jpg" class="img-fluid rounded mb-3" alt="E-Commerce Platform">
            </div>
            <div class="col-md-6">
              <h5>Project Overview</h5>
              <p>A full-featured online shopping platform with modern UI, secure payments, and user-friendly shopping experience. Includes product catalog, shopping cart, and order management.</p>
              <h6>Technologies Used:</h6>
              <span class="badge bg-primary me-1">Java</span>
              <span class="badge bg-success me-1">Spring MVC</span>
              <span class="badge bg-info me-1">PostgreSQL</span>
              <span class="badge bg-warning me-1">Thymeleaf</span>
              <span class="badge bg-danger me-1">Stripe API</span>
            </div>
          </div>
        `);
        break;
      default:
        modalTitle.text('Project Details');
        modalBody.html('<p>Project information not available.</p>');
    }

    // Show modal using jQuery
    modal.modal('show');
  });

  // Form submission handler
  $('#contactForm').submit(function(e) {
    e.preventDefault();

    // Get form data
    var formData = {
      firstName: $('#firstName').val(),
      lastName: $('#lastName').val(),
      email: $('#email').val(),
      message: $('#message').val(),
      subject: $('#subject').val()
    };

    // Validate form
    if (formData.firstName && formData.lastName && formData.email && formData.message) {
      // Show success message
      alert('Thank you for your message! I will get back to you soon.');

      // Reset form
      this.reset();

      // Add visual feedback to submit button
      var submitBtn = $(this).find('button[type="submit"]');
      submitBtn.text('Message Sent!').addClass('btn-success').removeClass('btn-success');
      setTimeout(() => {
        submitBtn.text('Send Message').removeClass('btn-success').addClass('btn-success');
      }, 3000);
    } else {
      alert('Please fill in all required fields.');
    }
  });

  // Smooth scrolling for navigation links
  $('a[href^="#"]').on('click', function(event) {
    var target = $(this.getAttribute('href'));
    if (target.length) {
      event.preventDefault();
      $('html, body').stop().animate({
        scrollTop: target.offset().top - 70
      }, 1000);
    }
  });

  // Show/hide elements on scroll (simple animation)
  $(window).scroll(function() {
    $('.card').each(function() {
      var elementTop = $(this).offset().top;
      var elementBottom = elementTop + $(this).outerHeight();
      var viewportTop = $(window).scrollTop();
      var viewportBottom = viewportTop + $(window).height();

      if (elementBottom > viewportTop && elementTop < viewportBottom) {
        $(this).addClass('fade-in-up');
      }
    });
  });

  // Newsletter subscription toggle
  $('#newsletter').change(function() {
    if ($(this).is(':checked')) {
      console.log('User subscribed to newsletter');
      // You could add additional logic here
    }
  });

  // Dynamic content loading example
  $('#loadMoreBtn').click(function() {
    // This button doesn't exist in HTML, but shows how to dynamically add content
    var newContent = `
      <div class="alert alert-info mt-3">
        <strong>Additional Information:</strong> This content was loaded dynamically using jQuery!
      </div>
    `;
    $(this).after(newContent);
    $(this).hide(); // Hide the button after loading
  });

  // Tooltip and popover initialization (already done in HTML, but can be done here too)
  $('[data-bs-toggle="tooltip"]').tooltip();
  $('[data-bs-toggle="popover"]').popover();

  // Console log for debugging
  console.log('MyDigi-Resume JavaScript loaded successfully!');
});