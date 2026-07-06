/**
 * PreOwned Properties — About Us Page JavaScript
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

  $(document).ready(function () {
    scrollToPageTop();
    initPageLoader();
    initNavbar();
    initMobileBottomNav();
    initScrollProgress();
    initBackToTop();
    initScrollReveal();
    initCounters();
    initRippleEffect();
    initMagneticButtons();
    initFormHandlers();
  });

  function initPageLoader() {
    var $loader = $('#pageLoader');
    var $loaderIcon = $('#loaderIcon');
    var $navbarIcon = $('#navbarIcon');
    var minDisplay = 1400;
    var startTime = Date.now();
    var hasAnimated = false;
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!$loader.length || !$loaderIcon.length || !$navbarIcon.length) {
      $('html, body').removeClass('loading');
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

  function initNavbar() {
    var $nav = $('#mainNav');
    var $progress = $('.scroll-progress');
    var $navbarIcon = $('#navbarIcon');
    var $navbarLogo = $('#navbarLogo');
    var brandAssets = {
      light: {
        icon: 'images/icon-white.svg',
        logo: 'images/logo-white.svg'
      },
      dark: {
        icon: 'images/icon-blue.svg',
        logo: 'images/logo-blue.svg'
      }
    };

    function updateNavbarBrand() {
      var theme = $nav.hasClass('scrolled') ? brandAssets.dark : brandAssets.light;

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

    $('.navbar-nav .nav-link').on('click', function () {
      if ($(window).width() < 992) {
        $('.navbar-collapse').collapse('hide');
      }
    });
  }

  function initMobileBottomNav() {
    var $menuBtn = $('#mobileNavMenuBtn');
    var $menuSheet = $('#mobileNavMenu');
    var $overlay = $('#mobileNavOverlay');
    var $closeBtn = $('#mobileNavMenuClose');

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

    $('.mobile-nav-sheet-link').on('click', closeMobileMenu);

    $(window).on('resize', throttle(function () {
      if ($(window).width() >= 992 && $menuBtn.hasClass('is-open')) {
        closeMobileMenu();
      }
    }, 100));
  }

  function initScrollProgress() {
    var $bar = $('#scrollProgressBar');

    $(window).on('scroll', throttle(function () {
      var scrollTop = $(window).scrollTop();
      var docHeight = $(document).height() - $(window).height();
      var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      $bar.css('width', progress + '%');
    }, 16));
  }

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

  function initCounters() {
    var $counters = $('.stat-number');
    var animated = false;

    function animateCounter($el) {
      var target = parseInt($el.data('target'), 10);
      var suffix = $el.data('suffix') || '';
      var duration = 2000;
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

  function initFormHandlers() {
    $('#newsletterForm').on('submit', function (e) {
      e.preventDefault();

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

  function showToast(message) {
    var $existing = $('.toast-notification');
    if ($existing.length) $existing.remove();

    var $toast = $('<div class="toast-notification">' + message + '</div>');

    $toast.css({
      position: 'fixed',
      bottom: '30px',
      left: '50%',
      transform: 'translateX(-50%) translateY(20px)',
      background: 'linear-gradient(135deg, var(--primary), #1a0a8a)',
      color: '#fff',
      padding: '14px 28px',
      borderRadius: '50px',
      fontSize: '0.9rem',
      fontWeight: '500',
      zIndex: '10001',
      opacity: '0',
      transition: 'all 0.4s ease',
      boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
      border: '1px solid rgba(234, 187, 115, 0.3)'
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
