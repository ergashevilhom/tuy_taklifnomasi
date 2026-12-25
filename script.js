const wedding = {
    groom: "Ilxomjon",
    bride: "Fotimaxon",
    date: "__-May",
    time: "18:00",
    venue: "_______",
    address: "Muzrabot tumani; "Do'stlik mahallasi"
};

// Ismlarni o'zgartirish
document.querySelector(".names .groom").textContent =
    wedding.groom;

document.querySelector(".names .bride").textContent =
    wedding.bride;

// Bosh harflar
document.querySelector(".initials span:first-child").textContent =
    wedding.groom[0];

document.querySelector(".initials span:last-child").textContent =
    wedding.bride[0];

// Sana va vaqt
document.querySelector(".date").textContent =
    wedding.date;

document.querySelector(".time").textContent =
    wedding.time;

// To'yxona va manzil
document.querySelector(".place strong").textContent =
    wedding.venue;

document.querySelector(".address").textContent =
    "MANZIL: " + wedding.address;

// Qayta ko'rish
document.getElementById("replay").addEventListener("click", () => {
    location.reload();
});