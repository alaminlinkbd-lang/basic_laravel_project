$(document).ready(function(){

 // =================== Carosole box ===================== const $track = $('.caro_box_00_carousel-track');
   
    const $track = $('.caro_box_00_carousel-track');
    const $container = $('.caro_box_00_carousel-container');
    const itemWidth = 300; // Fixed width
    const itemMargin = 20;

    // Duplicate first few items for infinite effect
    const $firstFew = $track.children('.caro_box_00_carousel-item').slice(0, 5);
    $firstFew.clone().appendTo($track);

    // Calculate how many items can fit in the container
    function getVisibleItemsCount() {
      const containerWidth = $container.width();
      return Math.floor((containerWidth + itemMargin) / (itemWidth + itemMargin));
    }

    let visibleItems = getVisibleItemsCount();

    function updateCarousel() {
      visibleItems = getVisibleItemsCount();
      
      // Reset carousel position to avoid glitches
      currentIndex = 0;
      $track.css('transition', 'none');
      $track.css('transform', 'translateX(0)');
      
      // Restart interval
      clearInterval(slideInterval);
      slideInterval = setInterval(slide, 9000);
    }

    let totalItems = $track.children('.caro_box_00_carousel-item').length - 5; // original items count (10)
    let currentIndex = 0;

    function slide() {
      currentIndex++;
      const maxIndex = totalItems;

      $track.css('transition', 'transform 1s ease');
      $track.css('transform', `translateX(-${currentIndex * (itemWidth + itemMargin)}px)`);

      if (currentIndex === maxIndex) {
        setTimeout(() => {
          $track.css('transition', 'none');
          $track.css('transform', 'translateX(0)');
          currentIndex = 0;
        }, 1000);
      }
    }

    let slideInterval = setInterval(slide, 9000);

    // Update on window resize
    $(window).on('resize', function () {
      updateCarousel();
    });
    
    // Initialize
    updateCarousel();
    
  // =================== HOVER LOGIC =====================
  $('#resources_item').hover(
    function () {
      $("#nav_item_li_box").addClass('hoveredres');
    },
    function () {
      $("#nav_item_li_box").removeClass('hoveredres');
    }
  );

  $('#bannerbox_design').hover(
    function () {
      $("#nav_item_li_box2").addClass('hoveredres');
    },
    function () {
      $("#nav_item_li_box2").removeClass('hoveredres');
    }
  );


 



  // =================== SCROLL NAV SHOW/HIDE =====================
  let lastScrollTop = 0;
  $(window).on("scroll", function () {
    let currentScroll = $(this).scrollTop();
    if (currentScroll < lastScrollTop) {
      $("#navHead").removeClass("hide");
    } else {
      $("#navHead").addClass("hide");
    } 
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
  });



  // =================== ZOOM BOX =====================
  const $box = $('.zoom-box');
  const $img = $box.find('img');

  $box.on('mousemove', function (e) {
    const offset = $box.offset();
    const x = e.pageX - offset.left;
    const y = e.pageY - offset.top;
    const originX = (x / $box.width()) * 100;
    const originY = (y / $box.height()) * 100;
    $img.css('transform-origin', `${originX}% ${originY}%`);
    $box.addClass('zoomed');
  });

  $box.on('mouseleave', function () {
    $box.removeClass('zoomed');
    $img.css('transform-origin', 'center center');
  });

  $('.thumbnail-box img').on('click', function () {
    const newBg = $(this).data('bg');
    $('.background-image').attr('src', newBg);
  });

  $('.background-image').attr('src', $('.thumbnail-box img').first().data('bg'));


  // =================== PRODUCT VIEW TABLE (subtotal + total) =====================
  function updateSubtotal(row) {
    const price = parseFloat(row.find('.price').data('price'));
    const qty = parseInt(row.find('.quantity').val()) || 0;
    const subtotal = price * qty;
    row.find('.subtotal').text(subtotal + ' Tk');
  }

  function updateTotal() {
    let total = 0;
    $('.product-row').each(function () {
      const row = $(this);
      const price = parseFloat(row.find('.price').data('price'));
      const qty = parseInt(row.find('.quantity').val()) || 0;
      total += price * qty;
    });
    $('#totalAmount').text(total + ' Tk');
  }

  $('.plus').click(function () {
    const row = $(this).closest('.product-row');
    let qty = parseInt(row.find('.quantity').val()) || 1;
    qty++;
    row.find('.quantity').val(qty);
    updateSubtotal(row);
    updateTotal();
  });

  $('.minus').click(function () {
    const row = $(this).closest('.product-row');
    let qty = parseInt(row.find('.quantity').val()) || 1;
    if (qty > 1) {
      qty--;
      row.find('.quantity').val(qty);
      updateSubtotal(row);
      updateTotal();
    }
  });

  $('.quantity').on('input', function () {
    const row = $(this).closest('.product-row');
    updateSubtotal(row);
    updateTotal();
  });

  $('.remove-btn').click(function () {
    $(this).closest('.product-row').remove();
    updateTotal();
  });

  updateTotal();


  // =================== PAYMENT METHOD DISPLAY SWITCH =====================
  const paymentSelect = document.getElementById("paymentMethod");

  if (paymentSelect) {
    const sections = {
      card: document.getElementById("section-card"),
      bkash: document.getElementById("section-bkash"),
      nagad: document.getElementById("section-nagad"),
      cod: document.getElementById("section-cod"),
    };

    function updatePaymentView(value) {
      for (let key in sections) {
        if (sections[key]) {
          sections[key].style.display = key === value ? "block" : "none";
        }
      }
    }

    paymentSelect.addEventListener("change", function () {
      updatePaymentView(this.value);
    });

    updatePaymentView(paymentSelect.value);
  }
// respensive Data----------------------------------------------------------------------------------------------------

  if ($(window).width() <= 768) {
  // =================== Mobile BOX TOGGLE ==============================================================================================================================

    // This code runs only on mobile devices (small screens)
    console.log("Mobile function triggered");

    // Example: Change background color
     let moved = false;
  function toggleSearchbox() {
    if (!moved) {
      $('#nav_item_li_box3').animate({ top: '20rem' }, 300).animate({ opacity: '1' }, 300);
    } else {
      $('#nav_item_li_box3').animate({ top: '-20rem' }, 100).animate({ opacity: '0' }, 100);
    }
    moved = !moved;
  }

  $('#searchbox').on('click', toggleSearchbox);

  // user box toggle
   $('#user_cercle_top').on('click', function () {
      $('#nav_item_li_box4').animate({ top: '20rem' }, 100)
  .animate({ right: '90px' }, 100);
    $('#nav_item_li_box4').slideToggle(200);
    });

  $('#cart_button').on('click', function () { 
    $('#nav_item_li_box5').animate({ top: '20rem' }, 100)
  .animate({ right: '90px' }, 100);
    $('#nav_item_li_box5').slideToggle(200);
  });


    
  }else{
  // =================== Pc BOX TOGGLE ==============================================================================================================================
    
  // =================== SEARCH BOX TOGGLE =====================
  let moved = false;
  function toggleSearchbox() {
    if (!moved) {
      $('#nav_item_li_box3').animate({ top: '4rem' }, 300).animate({ opacity: '1' }, 300);
    } else {
      $('#nav_item_li_box3').animate({ top: '-4rem' }, 300).animate({ opacity: '0' }, 200);
    }
    moved = !moved;
  }

  $('#searchbox').on('click', toggleSearchbox);

    $('#user_cercle_top').on('click', function () {
    $('#nav_item_li_box4').slideToggle(200);
      });

  $('#cart_button').on('click', function () {
    $('#nav_item_li_box5').slideToggle(200);
  });


  }




});
