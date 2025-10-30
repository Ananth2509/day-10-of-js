let imageInput = document.getElementById('imageInput');
let previewImage = document.getElementById('previewImage');

imageInput.addEventListener('change', function (event) {
    let file = event.target.files[0]; // Get the selected file
    if (file) {
        let reader = new FileReader();

        // When the file is loaded, display the image
        reader.onload = function (e) {
            previewImage.src = e.target.result;
            previewImage.style.display = 'block';
        };

        reader.readAsDataURL(file); // Convert image to base64 string
    } else {
        // Hide image if no file selected
        previewImage.style.display = 'none';
    }
});