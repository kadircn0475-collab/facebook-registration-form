
const saveForm = document.getElementById('form');


saveForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(saveForm);
    const userData = Object.fromEntries(formData.entries());
    delete userData.btnSubmit;

   
    const jsonResponse = JSON.stringify(userData, null, 2);
    
    console.log("Gönderilen Veri (JSON):", userData);

    
});