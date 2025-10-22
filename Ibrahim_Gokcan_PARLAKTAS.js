(() => {
  const init = () => {
    if (window.location.pathname !== "/") {
      console.log("wrong page");
      return;
    }
    appendJquery();
  };

  const appendJquery = () => {
    const script = document.createElement("script");
    script.src =
      "https://ajax.googleapis.com/ajax/libs/jquery/3.7.1/jquery.min.js";
    script.onload = () => fetchData();
    document.head.appendChild(script);
  };

  const buildHTML = (data) => {
    let productHtml = "";

    data.forEach((product) => {
      const { id, brand, name, url, img, price, original_price } = product;
      const original = parseFloat(original_price);
      const current = parseFloat(price);
      const [wholePart, decimalPart] = price.toString().split(".");
      const hasDiscount =
        original_price &&
        original_price !== price &&
        !isNaN(original) &&
        original > current;

      const discountRate = hasDiscount
        ? Math.floor(((original - current) / original) * 100)
        : 0;

      const discountTagHTML = hasDiscount
        ? `
          
            <p class="discounted-price">${original_price} TL</p>
              <p class="green mb-0">Sepette</p>
                  `
        : "";

      const priceClass = hasDiscount ? "price green" : "price";

      productHtml += `
        <div class="product" data-id="${id}">
          <a href="${url}" target="_blank">
            <div class="favorite">
              <div class="fav">
                <img class="default-favorite" src="/assets/toys/svg/heart-outline.svg">
                <img class="hovered-favorite" src="/assets/toys/svg/heart-orange-outline.svg">
                <img class="added-favorite" src="/assets/toys/svg/heart-orange-outline.svg">
              </div>
              <div class="list-popup">
                <p>Listelerime Ekle</p>
              </div>
            </div>
            <img class="product-img" src="${img}" alt="${name}" />
            <div class="product-info">
              <p class="desc"><strong>${brand}</strong> - ${name}</p>
              <div>
                ${discountTagHTML}
                <div class="add-to-cart">
                  <span class="${priceClass}">
  ${wholePart}<span class="decimal">.${decimalPart}</span> TL
</span>
                  <button class="add-to-cart-btn" type="button">
                    <img class="add-to-cart" src="/assets/toys/svg/plus-blue.svg">
                  </button>
                </div>
              </div>
            </div>
          </a>
        </div>`;
    });

    const html = `
      <div class="product-container">
        <h2 class="carousel-header">Beğenebileceğinizi Düşündüklerimiz</h2>
        <div class="carousel-container">
          <div class="carousel-track" id="track">
            ${productHtml}
          </div>
          <button id="prevBtn" aria-label="Previous">
            <img src="/assets/toys/svg/arrow-left.svg">
          </button>
          <button id="nextBtn" aria-label="Next">
            <img src="/assets/toys/svg/arrow-right.svg">
          </button>
        </div>
      </div>
    `;

    $("eb-product-carousel").before(html);
  };

  const buildCSS = () => {
    const css = `
      .product-container {
        position: relative;
        padding: 0 15px 50px 15px;
        margin-left: 15px;
        margin-right: 15px;
      }

      .desc {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.4;
        max-height: calc(1.4em * 2);
      }

      .carousel-container {
        max-width: 1296px;
        width: 100%;
        margin: auto;
        overflow-x: auto;
        overflow-y: visible;
        padding-left: 15px;
        padding-right: 15px;
      }

      .carousel-track {
        display: flex;
        transition: transform 0.4s ease;
      }

      .carousel-header {
        font-family: "Quicksand-Semibold";
        font-size: 3rem;
        font-weight: 700;
        color: #f28e00;
        margin: 0;
        padding: 25px 67px 25px 0;
        background-color: white;
        border-top-left-radius: 35px;
        border-top-right-radius: 35px;
      }

      .product {
        flex: 0 0 auto;
        margin-right: 16px;
        position: relative;
        background: white;
        border-radius: 8px;
        padding: 15px;
        text-align: center;
        border: 1px solid #F2F5F7;
      }

      .product:hover {
        border: 1px solid #C1CCD4;
        cursor: pointer;
      }

      .product-info {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        text-align: start;
        color: #2B2F33;
        height: 123px;
        font-size: 12px;
      }

      .product-img {
        width: auto;
        margin-bottom: 65px;
        height: 203px;
      }

      .price {
       font-family: "Quicksand-SemiBold";
       font-size: 20px;
      }

      .price .decimal {
        font-size: 14px;
      }

      .discounted-tag {
        display: flex;
        flex-direction: column;
      }

      .discounted-price {
        font-family: "Quicksand-SemiBold";
        font-size: 12px;
        font-weight: 500;
        margin-bottom:1rem;
      }

      .discount-rate {
        color: #00a365;
        font-size: 18px;
        font-weight: 700;
      }

      .green {
        color: #00a365;
      }

      .favorite {
        z-index: 10;
        position: absolute;
        top: 15px;
        right: 10px;
      }

      .fav {
        box-shadow: 0 2px 4px 0 #00000024;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 32px;
        height: 32px;
        background-color: white;
        border-radius: 50%;
      }
      
      .default-favorite, .hovered-favorite, .added-favorite {
        width:15px;
        height:15px;
      }

      .list-popup {
        position: absolute;
        display: none;
        flex-direction: column;
        align-items: center;
        height: 40px;
        background: #fff;
        bottom: -45px;
        right: 20px;
        border-radius: 8px;
        box-shadow: 0 1px 1px #0000001c;
        z-index: 990;
        white-space: nowrap;
        padding: 0 16px;
      }

      .list-popup p {
        margin-top: 10px;
        color: #6f6f6f;
        font-size: 12px;
        font-weight: 400;
      }

      .mb-0 {
        margin-bottom: 0;
        line-height:0.3;
      }

      #prevBtn,
      #nextBtn {
        z-index: 10000;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        position: absolute;
        bottom: 50%;
        background-color: #fff;
        border: none;
        cursor: pointer;
        box-shadow: 0 6px 2px #b0b0b003, 0 2px 9px #b0b0b014,
          0 2px 4px #b0b0b024, 0 0 1px #b0b0b03d, 0 0 1px #b0b0b047;
      }

      #prevBtn img,
      #nextBtn img {
        width: 14px;
        height: 14px;
      }

      #prevBtn {
        left: -35px;
      }

      #nextBtn {
        right: -35px;
      }

      .hovered-favorite,
      .added-favorite {
        display: none;
      }

      .add-to-cart {
        display: flex;
        justify-content: space-between;
        align-items:center;
      }

      .add-to-cart-btn {
        background: none;
        border: none;
        cursor: pointer;
        box-shadow: 0 6px 2px #b0b0b003, 0 2px 9px #b0b0b014,
          0 2px 4px #b0b0b024, 0 0 1px #b0b0b03d, 0 0 1px #b0b0b047;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        justify-items: center;
      }

      @media (max-width: 575.98px) {
        .product {
          width: 172px;
          margin-right: 16px;
        }
        .product-img {
          height: 150px;
        }
        .carousel-container {
          max-width: 100vw;
          padding-left: 15px;
          padding-right: 15px;
        }
        .carousel-header {
          font-size: 20px;
          text-wrap: nowrap;
          padding-left: 15px;
        }
      }

      @media (min-width: 576px) and (max-width: 767.98px) {
        .product {
          width: 335px;
        }
        .product-img {
          height: 203px;
        }
        .carousel-container {
          max-width: 540px;
        }
      }

      @media (min-width: 768px) and (max-width: 991.98px) {
        .product {
          width: 337px !important;
          margin-right: 16px;
        }
        .carousel-container {
          max-width: 720px;
        }
      }

      @media (min-width: 992px) and (max-width: 1279.98px) {
        .product {
          width: 300px;
        }
        .carousel-container {
          max-width: 960px;
        }
      }

      @media (min-width: 1280px) and (max-width: 1479.98px) {
        .product {
          width: 275px;
        }
        .carousel-container {
          max-width: 1180px;
        }
      }

      @media (min-width: 1480px) and (max-width: 1579.98px) {
        .product {
          width: 240.33px;
        }
        .carousel-container {
          max-width: 1296px;
        }
      }

      @media (min-width: 1580px) {
        .product {
          width: 245px;
        }
        .carousel-container {
          max-width: 1320px;
        }
        #prevBtn {
          left: -35px;
        }
        #nextBtn {
          right: -35px;
        }
      }
    `;
    $("<style>").addClass("carousel-style").html(css).appendTo("head");
  };

  const setEvents = () => {
    const $track = $("#track");
    const $prevBtn = $("#prevBtn");
    const $nextBtn = $("#nextBtn");

    let currentOffset = 0;

    const updateCarousel = () => {
      const productWidth = $(".product").outerWidth(true);
      const visibleWidth = $(".carousel-container").width();
      const totalProducts = $track.children().length;
      const totalWidth = totalProducts * productWidth;
      const maxScroll = Math.max(0, totalWidth - visibleWidth);

      if (currentOffset < 0) currentOffset = 0;
      if (currentOffset > maxScroll) currentOffset = maxScroll;

      $track.css("transform", `translateX(-${currentOffset}px)`);
    };

    $nextBtn.on("click", () => {
      const productWidth = $(".product").outerWidth(true);
      const visibleWidth = $(".carousel-container").width();
      const totalProducts = $track.children().length;
      const totalWidth = totalProducts * productWidth;
      const maxScroll = Math.max(0, totalWidth - visibleWidth);

      currentOffset += productWidth;
      if (currentOffset > maxScroll) currentOffset = maxScroll;
      $track.css("transform", `translateX(-${currentOffset}px)`);
    });

    $prevBtn.on("click", () => {
      const productWidth = $(".product").outerWidth(true);
      currentOffset -= productWidth;
      if (currentOffset < 0) currentOffset = 0;
      $track.css("transform", `translateX(-${currentOffset}px)`);
    });

    $(window).on("resize", updateCarousel);
    updateCarousel();

    const getFavorites = () =>
      JSON.parse(localStorage.getItem("favorites") || "[]");

    const addFavorite = (id) => {
      const favorites = getFavorites();
      if (!favorites.includes(id)) {
        favorites.push(id);
        localStorage.setItem("favorites", JSON.stringify(favorites));
      }
    };

    const removeFavorite = (id) => {
      const favorites = getFavorites().filter((f) => f !== id);
      localStorage.setItem("favorites", JSON.stringify(favorites));
    };

    const isFavorite = (id) => getFavorites().includes(id);

    $(".product").each(function () {
      const $product = $(this);
      const id = $product.data("id");
      const $fav = $product.find(".favorite");
      const $default = $fav.find(".default-favorite");
      const $hovered = $fav.find(".hovered-favorite");
      const $added = $fav.find(".added-favorite");
      const $popup = $fav.find(".list-popup");

      let isAdded = isFavorite(id);

      if (isAdded) {
        $default.hide();
        $hovered.hide();
        $added.show();
      }

      $fav.on("mouseenter", () => {
        if (!isAdded) {
          $default.hide();
          $hovered.show();
        }
        $popup.stop(true, true).fadeIn(150);
      });

      $fav.on("mouseleave", () => {
        if (!isAdded) {
          $hovered.hide();
          $default.show();
        }
        $popup.stop(true, true).fadeOut(150);
      });

      $fav.on("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        isAdded = !isAdded;

        if (isAdded) {
          addFavorite(id);
          $default.hide();
          $hovered.hide();
          $added.show();
        } else {
          removeFavorite(id);
          $added.hide();
          $default.show();
        }
      });
    });

    $(".add-to-cart-btn").on("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const name = $(this).closest(".product").find(".product-img").attr("alt");
      console.log("Sepete eklendi:", name);
    });
  };

  const fetchData = () => {
    const stored = JSON.parse(localStorage.getItem("products"));
    if (stored?.length > 0) {
      buildCSS();
      buildHTML(stored);
      setEvents();
      return;
    }

    $.ajax({
      url: "https://gist.githubusercontent.com/sevindi/8bcbde9f02c1d4abe112809c974e1f49/raw/9bf93b58df623a9b16f1db721cd0a7a539296cf0/products.json",
      method: "GET",
      dataType: "json",
      success: (data) => {
        localStorage.setItem("products", JSON.stringify(data));
        buildCSS();
        buildHTML(data);
        setEvents();
      },
      error: (xhr, status, error) => {
        console.error("An error occurred:", error);
      },
    });
  };

  init();
})();

