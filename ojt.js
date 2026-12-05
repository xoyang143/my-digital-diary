
const closedCover = document.getElementById("closedCover");
const openBook = document.getElementById("openBook");
const bookElement = document.getElementById("flipbook");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const closeBtn = document.getElementById("closeBook");
const pageCount = document.getElementById("pageCount");

let pageFlip = null;

function updatePageNumber() {
    if (!pageFlip) return;

    const current = pageFlip.getCurrentPageIndex();
    const total = pageFlip.getPageCount();

    pageCount.textContent = `PAGE ${current + 1} / ${total}`;
}

function initializeBook() {
    if (pageFlip) return;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    pageFlip = new St.PageFlip(bookElement, {
        // PAGE DIMENSIONS
        width: isMobile ? 300 : 425,
        height: isMobile ? 430 : 600,

        size: "stretch",

        minWidth: isMobile ? 250 : 350,
        maxWidth: isMobile ? 380 : 500,

        minHeight: isMobile ? 350 : 500,
        maxHeight: isMobile ? 520 : 700,

        // RESPONSIVE FLIPPING
        showCover: false,
        usePortrait: isMobile,

        // FLIP ANIMATION
        flippingTime: 900,
        drawShadow: true,
        maxShadowOpacity: 0.3,

        // MOBILE TOUCH SUPPORT
        mobileScrollSupport: false,
        clickEventForward: true,
        useMouseEvents: true
    });

    pageFlip.loadFromHTML(
        document.querySelectorAll("#flipbook .page")
    );

    pageFlip.on("flip", updatePageNumber);
    pageFlip.on("init", updatePageNumber);

    updatePageNumber();
}

// OPEN NOTEBOOK
closedCover.addEventListener("click", () => {
    closedCover.classList.add("hidden");
    openBook.classList.remove("hidden");

    // Wait until notebook is visible before initializing
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            initializeBook();
        });
    });
});

// NEXT PAGE
nextBtn.addEventListener("click", () => {
    if (pageFlip) {
        pageFlip.flipNext();
    }
});

// PREVIOUS PAGE
prevBtn.addEventListener("click", () => {
    if (pageFlip) {
        pageFlip.flipPrev();
    }
});

// CLOSE NOTEBOOK
closeBtn.addEventListener("click", () => {
    openBook.classList.add("hidden");
    closedCover.classList.remove("hidden");
});
