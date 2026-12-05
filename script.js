// FIRST YEAR PHOTOS
const firstYearPhotos = [
    "images/first-1.png",
    "images/first-2.png",
    "images/first-3.png"
];

// SECOND YEAR PHOTOS
const secondYearPhotos = [
    "images/second-1.png",
    "images/second-2.png",
    "images/second-3.png"
];

// THIRD YEAR PHOTOS
const thirdYearPhotos = [
    "images/third-1.png",
    "images/third-2.png",
    "images/third-3.png"
];


const fourthYearPhotos = [
    "images/fourth-1.png",
    "images/fourth-2.png",
    "images/fourth-3.png"
];

const isSecondYear = document.body.classList.contains("second-year-page");
const isThirdYear = document.body.classList.contains("third-year-page");

let currentPhotos = firstYearPhotos;

if (isSecondYear) {
    currentPhotos = secondYearPhotos;
} else if (isThirdYear) {
    currentPhotos = thirdYearPhotos;
}

let currentPhoto = 0;

function changePhoto(direction) {
    currentPhoto =
        (currentPhoto + direction + currentPhotos.length) %
        currentPhotos.length;

    document.getElementById("slideshow-photo").src =
        currentPhotos[currentPhoto];
}
const isFourthYear = document.body.classList.contains("fourth-year-page");

if (isSecondYear) currentPhotos = secondYearPhotos;
else if (isThirdYear) currentPhotos = thirdYearPhotos;
else if (isFourthYear) currentPhotos = fourthYearPhotos;