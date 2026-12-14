// display image preview section
function openImage(image) {
    document.getElementById("imagePreview").style.display = "flex";
    document.getElementById("previewImage").src = image.src;
}
//Hide image preview section

function closeImage() {
    document.getElementById("imagePreview").style.display = "none";
}