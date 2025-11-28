document.addEventListener("DOMContentLoaded", () => {
    const nextBtn = document.querySelector("button, #nextBtn, .next");

    if (!nextBtn) {
        console.error("Tombol Next tidak ditemukan!");
        return;
    }

    nextBtn.addEventListener("click", (e) => {
        e.preventDefault();

        const name = document.querySelector("input[placeholder='Name']");
        const email = document.querySelector("input[placeholder='Email']");
        const phone = document.querySelector("input[placeholder='Phone']");
        const date = document.querySelector("input[placeholder='Date (D / M)']");
        const addr = document.querySelector("textarea");

        if (
            !name.value.trim() ||
            !email.value.trim() ||
            !phone.value.trim() ||
            !date.value.trim() ||
            !addr.value.trim()
        ) {
            alert("⚠️ Mohon lengkapi semua form terlebih dahulu!");
            return;
        }

         alert('🎉 Terima kasih sudah mengisi form, ${name.value.trim()}!');
    });
});