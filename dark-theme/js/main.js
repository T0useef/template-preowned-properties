/**
 * PreOwned Properties — Dark Theme JavaScript
 * Premium Real Estate Landing Page
 */

(function ($) {
  'use strict';

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  function scrollToPageTop() {
    window.scrollTo(0, 0);
    $('html, body').scrollTop(0);
  }

  window.addEventListener('pageshow', function () {
    scrollToPageTop();
  });

  /* ==========================================
     INITIALIZATION
     ========================================== */
  $(document).ready(function () {
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    scrollToPageTop();
    initPageLoader();
    initNavbar();
    initMobileBottomNav();
    initScrollProgress();
    initBackToTop();
    initScrollReveal();
    initCounters();
    initTestimonialSlider();
    initSearchToggle();
    initSelect2();
    initFavorites();
    initPropertyGalleries();
    initRippleEffect();
    initMagneticButtons();
    initSmoothScroll();
    initFormHandlers();
    initActiveNavLink();
  });

  /* ==========================================
     PAGE LOADER — ICON FLIES TO NAVBAR
     ========================================== */
  function initPageLoader() {
    var $loader = $('#pageLoader');
    var $loaderIcon = $('#loaderIcon');
    var $navbarIcon = $('#navbarIcon');
    var minDisplay = 1600;
    var startTime = Date.now();
    var hasAnimated = false;
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!$loader.length || !$loaderIcon.length || !$navbarIcon.length) {
      return;
    }

    function runIconMove() {
      if (hasAnimated) return;
      hasAnimated = true;

      if (prefersReducedMotion) {
        $loader.addClass('is-icon-moving');
        $('html, body').removeClass('loading');
        $loaderIcon.css('visibility', 'hidden');
        $('body').addClass('icon-arrived');
        return;
      }

      var fromRect = $loaderIcon[0].getBoundingClientRect();
      var toRect = $navbarIcon[0].getBoundingClientRect();
      var scale = toRect.height / fromRect.height;
      var deltaX = (toRect.left + toRect.width / 2) - (fromRect.left + fromRect.width / 2);
      var deltaY = (toRect.top + toRect.height / 2) - (fromRect.top + fromRect.height / 2);

      var $fly = $loaderIcon.clone()
        .attr('id', 'flyingIcon')
        .addClass('loader-icon-flying')
        .css({ visibility: 'visible' });

      $('body').append($fly);
      $loaderIcon.css('visibility', 'hidden');

      $fly.css({
        position: 'fixed',
        top: fromRect.top + 'px',
        left: fromRect.left + 'px',
        width: fromRect.width + 'px',
        height: fromRect.height + 'px',
        margin: 0,
        zIndex: 100001,
        transform: 'translate(0, 0) scale(1)',
        transition: 'none'
      });

      $loader.addClass('is-icon-moving');
      $('html, body').removeClass('loading');

      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          $fly.css({
            transition: 'transform 1.15s cubic-bezier(0.45, 0, 0.15, 1)',
            transform: 'translate(' + deltaX + 'px, ' + deltaY + 'px) scale(' + scale + ')'
          });
        });
      });

      $fly.one('transitionend', function (e) {
        if (e.originalEvent.propertyName !== 'transform') return;
        $fly.remove();
        $('body').addClass('icon-arrived');
      });
    }

    function startIconMove() {
      var elapsed = Date.now() - startTime;
      var wait = Math.max(0, minDisplay - elapsed);
      setTimeout(runIconMove, wait);
    }

    if (document.readyState === 'complete') {
      startIconMove();
    } else {
      $(window).on('load', startIconMove);
    }
  }

  function getScrollOffset() {
    if ($(window).width() < 992) {
      return ($('#mobileBottomNav').outerHeight() || 72) + 24;
    }

    return 80;
  }

  /* ==========================================
     NAVBAR SCROLL EFFECT
     ========================================== */
  function initNavbar() {
    var $nav = $('#mainNav');
    var $progress = $('.scroll-progress');
    var $navbarIcon = $('#navbarIcon');
    var $navbarLogo = $('#navbarLogo');
    var brandAssets = {
      light: {
        icon: '../images/icon-white.svg',
        logo: '../images/logo-white.svg'
      },
      dark: {
        icon: '../images/icon-white.svg',
        logo: '../images/logo-white.svg'
      }
    };

    function updateNavbarBrand() {
      var isScrolled = $nav.hasClass('scrolled');
      var theme = isScrolled ? brandAssets.dark : brandAssets.light;

      if ($navbarIcon.length) {
        $navbarIcon.attr('src', theme.icon);
      }

      if ($navbarLogo.length) {
        $navbarLogo.attr('src', theme.logo);
      }
    }

    function updateNavbar() {
      if ($(window).scrollTop() > 50) {
        $nav.addClass('scrolled');
        $progress.addClass('scrolled');
      } else {
        $nav.removeClass('scrolled');
        $progress.removeClass('scrolled');
      }

      updateNavbarBrand();
    }

    $(window).on('scroll', throttle(updateNavbar, 16));
    $(window).on('resize', throttle(updateNavbar, 100));
    updateNavbar();

    $('.navbar-collapse').on('show.bs.collapse hide.bs.collapse', function () {
      $nav.toggleClass('menu-open');
    });

    $('.navbar-nav .nav-link').on('click', function () {
      if ($(window).width() < 992) {
        $('.navbar-collapse').collapse('hide');
      }
    });
  }

  /* ==========================================
     MOBILE BOTTOM NAVIGATION
     ========================================== */
  function initMobileBottomNav() {
    var $menuBtn = $('#mobileNavMenuBtn');
    var $menuSheet = $('#mobileNavMenu');
    var $overlay = $('#mobileNavOverlay');
    var $closeBtn = $('#mobileNavMenuClose');
    var menuSections = ['why-us', 'categories', 'how-it-works', 'cta'];

    if (!$menuBtn.length || !$menuSheet.length) {
      return;
    }

    function openMobileMenu() {
      $menuBtn.addClass('is-open').attr('aria-expanded', 'true');
      $menuSheet.removeAttr('hidden').addClass('is-open');
      $overlay.removeAttr('hidden').addClass('is-open');
      $('body').addClass('mobile-menu-open');
    }

    function closeMobileMenu() {
      $menuBtn.removeClass('is-open').attr('aria-expanded', 'false');
      $menuSheet.removeClass('is-open');
      $overlay.removeClass('is-open');
      $('body').removeClass('mobile-menu-open');

      window.setTimeout(function () {
        if (!$menuSheet.hasClass('is-open')) {
          $menuSheet.attr('hidden', true);
          $overlay.attr('hidden', true);
        }
      }, 350);
    }

    $menuBtn.on('click', function () {
      if ($menuBtn.hasClass('is-open')) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    $closeBtn.on('click', closeMobileMenu);
    $overlay.on('click', closeMobileMenu);

    $(document).on('keydown', function (e) {
      if (e.key === 'Escape' && $menuBtn.hasClass('is-open')) {
        closeMobileMenu();
      }
    });

    $('.mobile-nav-sheet-link, .mobile-nav-item[href^="#"]').on('click', function () {
      closeMobileMenu();
    });

    $(window).on('resize', throttle(function () {
      if ($(window).width() >= 992 && $menuBtn.hasClass('is-open')) {
        closeMobileMenu();
      }
    }, 100));

    window.mobileMenuSections = menuSections;
  }

  /* ==========================================
     SCROLL PROGRESS BAR
     ========================================== */
  function initScrollProgress() {
    var $bar = $('#scrollProgressBar');

    $(window).on('scroll', throttle(function () {
      var scrollTop = $(window).scrollTop();
      var docHeight = $(document).height() - $(window).height();
      var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      $bar.css('width', progress + '%');
    }, 16));
  }

  /* ==========================================
     BACK TO TOP BUTTON
     ========================================== */
  function initBackToTop() {
    var $btn = $('#backToTop');

    $(window).on('scroll', throttle(function () {
      if ($(window).scrollTop() > 500) {
        $btn.addClass('visible');
      } else {
        $btn.removeClass('visible');
      }
    }, 100));

    $btn.on('click', function () {
      $('html, body').animate({ scrollTop: 0 }, 600, 'swing');
    });
  }

  /* ==========================================
     SCROLL REVEAL ANIMATIONS
     ========================================== */
  function initScrollReveal() {
    var $elements = $('.reveal-fade-up, .reveal-fade-left, .reveal-fade-right, .reveal-zoom-in');

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            $(entry.target).addClass('revealed');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
      });

      $elements.each(function () {
        observer.observe(this);
      });
    } else {
      $elements.addClass('revealed');
    }
  }

  /* ==========================================
     ANIMATED COUNTERS
     ========================================== */
  function initCounters() {
    var $counters = $('.stat-number');
    var animated = false;

    function animateCounter($el) {
      var target = parseInt($el.data('target'), 10);
      var suffix = $el.data('suffix') || '';
      var duration = 2000;
      var start = 0;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.floor(eased * target);

        $el.text(formatNumber(current) + suffix);

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }

      requestAnimationFrame(step);
    }

    function formatNumber(num) {
      return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    function checkCounters() {
      if (animated) return;

      var $section = $('#stats');
      if (!$section.length) return;

      var sectionTop = $section.offset().top;
      var sectionBottom = sectionTop + $section.outerHeight();
      var viewTop = $(window).scrollTop();
      var viewBottom = viewTop + $(window).height();

      if (sectionBottom > viewTop && sectionTop < viewBottom - 100) {
        animated = true;
        $counters.each(function (index) {
          var $counter = $(this);
          setTimeout(function () {
            animateCounter($counter);
          }, index * 150);
        });
      }
    }

    $(window).on('scroll', throttle(checkCounters, 100));
    checkCounters();
  }

  /* ==========================================
     TESTIMONIAL SLIDER
     ========================================== */
  function initTestimonialSlider() {
    var $track = $('#testimonialsTrack');
    var $slides = $track.find('.testimonial-slide');
    var $dotsContainer = $('#testimonialDots');
    var currentIndex = 0;
    var totalSlides = $slides.length;
    var autoPlayInterval;
    var touchStartX = 0;
    var touchEndX = 0;

    if (totalSlides === 0) return;

    for (var i = 0; i < totalSlides; i++) {
      var $dot = $('<button>', {
        class: 'testimonial-dot' + (i === 0 ? ' active' : ''),
        'aria-label': 'Go to testimonial ' + (i + 1),
        'data-index': i
      });
      $dotsContainer.append($dot);
    }

    function goToSlide(index) {
      currentIndex = index;
      if (currentIndex >= totalSlides) currentIndex = 0;
      if (currentIndex < 0) currentIndex = totalSlides - 1;

      $track.css('transform', 'translateX(-' + (currentIndex * 100) + '%)');
      $dotsContainer.find('.testimonial-dot').removeClass('active');
      $dotsContainer.find('.testimonial-dot').eq(currentIndex).addClass('active');
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function startAutoPlay() {
      autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoPlay() {
      clearInterval(autoPlayInterval);
    }

    $dotsContainer.on('click', '.testimonial-dot', function () {
      stopAutoPlay();
      goToSlide(parseInt($(this).data('index'), 10));
      startAutoPlay();
    });

    $track.on('touchstart', function (e) {
      touchStartX = e.originalEvent.changedTouches[0].screenX;
      stopAutoPlay();
    });

    $track.on('touchend', function (e) {
      touchEndX = e.originalEvent.changedTouches[0].screenX;
      var diff = touchStartX - touchEndX;

      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          goToSlide(currentIndex + 1);
        } else {
          goToSlide(currentIndex - 1);
        }
      }

      startAutoPlay();
    });

    $('.testimonials-wrapper').on('mouseenter', stopAutoPlay).on('mouseleave', startAutoPlay);

    startAutoPlay();
  }

  /* ==========================================
     SEARCH TOGGLE (BUY / RENT)
     ========================================== */
  function initSearchToggle() {
    $('.search-toggle-btn').on('click', function () {
      $('.search-toggle-btn').removeClass('active');
      $(this).addClass('active');
    });
  }

  /* ==========================================
     SELECT2 — HERO SEARCH DROPDOWNS
     ========================================== */
  function initSelect2() {
    if (typeof $.fn.select2 !== 'function') {
      return;
    }

    var $selects = $('#propertySearchForm select');

    function alignSearchSelect2Dropdown($select) {
      var $field = $select.closest('.search-field');
      var $dropdown = $('.select2-dropdown.search-select2-dropdown');

      if (!$field.length || !$dropdown.length) {
        return;
      }

      var rect = $field[0].getBoundingClientRect();
      var viewportWidth = window.innerWidth;
      var edgeGap = 12;
      var width = rect.width;
      var left = rect.left;

      if (left < edgeGap) {
        left = edgeGap;
      }

      if (left + width > viewportWidth - edgeGap) {
        width = Math.max(0, viewportWidth - edgeGap * 2);
        left = edgeGap;
      }

      $dropdown.css({
        position: 'fixed',
        left: left + 'px',
        top: rect.bottom + 4 + 'px',
        width: width + 'px',
        minWidth: width + 'px',
        maxWidth: width + 'px'
      });
    }

    $selects.each(function () {
      var $select = $(this);

      $select.select2({
        minimumResultsForSearch: 0,
        width: '100%',
        dropdownParent: $('body')
      });

      $select.on('select2:open', function () {
        var $dropdown = $('.select2-dropdown').last();
        $dropdown.addClass('search-select2-dropdown');
        requestAnimationFrame(function () {
          alignSearchSelect2Dropdown($select);
        });
      });
    });

    $(window).on('resize scroll', throttle(function () {
      $selects.each(function () {
        var $select = $(this);

        if ($select.select2('isOpen')) {
          alignSearchSelect2Dropdown($select);
          return false;
        }
      });
    }, 16));
  }

  /* ==========================================
     FAVORITE BUTTONS
     ========================================== */
  function initFavorites() {
    $('.favorite-btn').on('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      $(this).toggleClass('active');

      var $icon = $(this).find('i');
      if ($(this).hasClass('active')) {
        $icon.addClass('bi-heart-fill').removeClass('bi-heart');
      } else {
        $icon.addClass('bi-heart').removeClass('bi-heart-fill');
      }
    });
  }

  /* ==========================================
     PROPERTY CARD GALLERIES
     ========================================== */
  function initPropertyGalleries() {
    $('.property-gallery').each(function () {
      var $gallery = $(this);
      var $viewport = $gallery.find('.property-gallery-viewport');
      var $track = $gallery.find('.property-gallery-track');
      var $slides = $track.find('.property-gallery-slide');
      var total = $slides.length;
      var current = 0;
      var isAnimating = false;
      var $dots = $gallery.find('.gallery-dots');
      var $counter = $gallery.find('.gallery-counter');

      if (total <= 1) {
        $gallery.find('.gallery-nav, .gallery-dots, .gallery-counter').hide();
        return;
      }

      $dots.empty();
      for (var i = 0; i < total; i++) {
        $dots.append(
          '<button type="button" class="gallery-dot' + (i === 0 ? ' active' : '') + '" aria-label="Photo ' + (i + 1) + '" data-index="' + i + '"></button>'
        );
      }

      function getOffset() {
        return $viewport[0].offsetWidth * current;
      }

      function updateGallery(animate) {
        var offset = getOffset();
        if (animate === false) {
          $track.css('transition', 'none');
        } else {
          $track.css('transition', '');
        }
        $track.css('transform', 'translate3d(-' + offset + 'px, 0, 0)');
        if (animate === false) {
          $track[0].offsetHeight;
          $track.css('transition', '');
        }
        $dots.find('.gallery-dot').removeClass('active').eq(current).addClass('active');
        $counter.text((current + 1) + ' / ' + total);
      }

      function goTo(index) {
        if (isAnimating) return;
        var next = (index + total) % total;
        if (next === current) return;

        isAnimating = true;
        current = next;
        updateGallery(true);

        setTimeout(function () {
          isAnimating = false;
        }, 600);
      }

      $gallery.find('.gallery-prev').on('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        goTo(current - 1);
      });

      $gallery.find('.gallery-next').on('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        goTo(current + 1);
      });

      $dots.on('click', '.gallery-dot', function (e) {
        e.stopPropagation();
        goTo(parseInt($(this).data('index'), 10));
      });

      var touchStartX = 0;
      $gallery.on('touchstart', function (e) {
        touchStartX = e.originalEvent.changedTouches[0].screenX;
      });

      $gallery.on('touchend', function (e) {
        var touchEndX = e.originalEvent.changedTouches[0].screenX;
        var diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 45) {
          goTo(diff > 0 ? current + 1 : current - 1);
        }
      });

      $(window).on('resize', throttle(function () {
        updateGallery(false);
      }, 100));

      updateGallery(false);
    });
  }

  /* ==========================================
     RIPPLE BUTTON EFFECT
     ========================================== */
  function initRippleEffect() {
    $('.ripple-btn').on('click', function (e) {
      var $btn = $(this);
      var offset = $btn.offset();
      var x = e.pageX - offset.left;
      var y = e.pageY - offset.top;

      var $ripple = $('<span class="ripple"></span>');
      $ripple.css({
        left: x + 'px',
        top: y + 'px',
        width: '10px',
        height: '10px',
        marginLeft: '-5px',
        marginTop: '-5px'
      });

      $btn.append($ripple);

      setTimeout(function () {
        $ripple.remove();
      }, 600);
    });
  }

  /* ==========================================
     MAGNETIC BUTTONS
     ========================================== */
  function initMagneticButtons() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    $('.magnetic-btn').on('mousemove', function (e) {
      var $btn = $(this);
      var rect = this.getBoundingClientRect();
      var x = e.clientX - rect.left - rect.width / 2;
      var y = e.clientY - rect.top - rect.height / 2;

      $btn.css('transform', 'translate(' + (x * 0.2) + 'px, ' + (y * 0.2) + 'px)');
    });

    $('.magnetic-btn').on('mouseleave', function () {
      $(this).css('transform', '');
    });
  }

  /* ==========================================
     SMOOTH SCROLL
     ========================================== */
  function initSmoothScroll() {
    $('a[href^="#"]').on('click', function (e) {
      var target = $(this.getAttribute('href'));

      if (target.length) {
        e.preventDefault();
        $('html, body').animate({
          scrollTop: target.offset().top - getScrollOffset()
        }, 700, 'swing');
      }
    });
  }

  /* ==========================================
     ACTIVE NAV LINK ON SCROLL
     ========================================== */
  function initActiveNavLink() {
    var $sections = $('section[id]');
    var $desktopLinks = $('.nav-link-animated');
    var $bottomLinks = $('.mobile-nav-item[href^="#"]');
    var $sheetLinks = $('.mobile-nav-sheet-link');
    var $menuBtn = $('#mobileNavMenuBtn');
    var menuSections = window.mobileMenuSections || ['why-us', 'categories', 'how-it-works', 'cta'];

    function updateActiveNav() {
      var scrollPos = $(window).scrollTop() + getScrollOffset();
      var activeId = '';

      $sections.each(function () {
        var $section = $(this);
        var top = $section.offset().top;
        var bottom = top + $section.outerHeight();
        var id = $section.attr('id');

        if (scrollPos >= top && scrollPos < bottom) {
          activeId = id;
        }
      });

      $desktopLinks.removeClass('active');
      $bottomLinks.removeClass('active');
      $sheetLinks.removeClass('active');
      $menuBtn.removeClass('is-active-section');

      if (!activeId) {
        return;
      }

      $desktopLinks.filter('[href="#' + activeId + '"]').addClass('active');

      if (menuSections.indexOf(activeId) !== -1) {
        $menuBtn.addClass('is-active-section');
        $sheetLinks.filter('[href="#' + activeId + '"]').addClass('active');
      } else {
        $bottomLinks.filter('[href="#' + activeId + '"]').addClass('active');
      }
    }

    $(window).on('scroll', throttle(updateActiveNav, 100));
    updateActiveNav();
  }

  /* ==========================================
     FORM HANDLERS
     ========================================== */
  function initFormHandlers() {
    $('#propertySearchForm').on('submit', function (e) {
      e.preventDefault();

      var type = $('.search-toggle-btn.active').data('type');
      var location = $('#searchLocation').val();
      var propertyType = $('#searchType').val();
      var budget = $('#searchBudget').val();
      var bedrooms = $('#searchBedrooms').val();

      var $btn = $(this).find('.btn-search');
      var originalHtml = $btn.html();

      $btn.html('<i class="bi bi-hourglass-split"></i> Searching...');
      $btn.prop('disabled', true);

      setTimeout(function () {
        $btn.html(originalHtml);
        $btn.prop('disabled', false);

        var message = 'Searching for ' + (type === 'rent' ? 'rental' : 'sale') + ' properties';
        if (location) message += ' in ' + location;
        message += '...';

        showToast(message);
      }, 1500);
    });

    $('#newsletterForm').on('submit', function (e) {
      e.preventDefault();

      var email = $('#newsletterEmail').val();
      var $btn = $(this).find('button');
      var originalHtml = $btn.html();

      $btn.html('<i class="bi bi-check-lg"></i>');
      $btn.prop('disabled', true);

      setTimeout(function () {
        $btn.html(originalHtml);
        $btn.prop('disabled', false);
        $('#newsletterEmail').val('');
        showToast('Thank you for subscribing!');
      }, 1500);
    });
  }

  /* ==========================================
     TOAST NOTIFICATION
     ========================================== */
  function showToast(message) {
    var $existing = $('.toast-notification');
    if ($existing.length) $existing.remove();

    var $toast = $('<div class="toast-notification">' + message + '</div>');

    $toast.css({
      position: 'fixed',
      bottom: '30px',
      left: '50%',
      transform: 'translateX(-50%) translateY(20px)',
      background: 'linear-gradient(135deg, #16162a, #090059)',
      color: '#fff',
      padding: '14px 28px',
      borderRadius: '50px',
      fontSize: '0.9rem',
      fontWeight: '500',
      zIndex: '10001',
      opacity: '0',
      transition: 'all 0.4s ease',
      boxShadow: '0 8px 30px rgba(0,0,0,0.45)',
      border: '1px solid rgba(234, 187, 115, 0.35)'
    });

    $('body').append($toast);

    setTimeout(function () {
      $toast.css({
        opacity: '1',
        transform: 'translateX(-50%) translateY(0)'
      });
    }, 10);

    setTimeout(function () {
      $toast.css({
        opacity: '0',
        transform: 'translateX(-50%) translateY(20px)'
      });
      setTimeout(function () {
        $toast.remove();
      }, 400);
    }, 3000);
  }

  /* ==========================================
     UTILITY: THROTTLE
     ========================================== */
  function throttle(func, limit) {
    var inThrottle;
    return function () {
      var args = arguments;
      var context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(function () {
          inThrottle = false;
        }, limit);
      }
    };
  }

})(jQuery);
