const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");
const cartItems = document.getElementById("cartItems");
const totalAmount = document.getElementById("totalAmount");
const newsletterForm = document.getElementById("newsletterForm");
const newsletterMessage = document.getElementById("newsletterMessage");
const selectedServices = [];

const emailConfig = {
    publicKey: "YOUR_PUBLIC_KEY",
    serviceId: "YOUR_SERVICE_ID",
    templateId: "YOUR_TEMPLATE_ID"
};

if (window.emailjs && emailConfig.publicKey !== "YOUR_PUBLIC_KEY") {
    emailjs.init({
        publicKey: emailConfig.publicKey
    });
}

function updateCart(){
    cartItems.innerHTML = "";

    if (selectedServices.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">No added items</p>';
        totalAmount.textContent = "0";
        return;
    }

    let total = 0;

    selectedServices.forEach(function(service){
        total += service.price;

        const item = document.createElement("div");
        item.className = "cart-row";
        item.innerHTML = "<span>" + service.name + "</span><strong>Rs. " + service.price + "</strong>";
        cartItems.appendChild(item);
    });

    totalAmount.textContent = total;
}

document.querySelectorAll(".add-service").forEach(function(button){
    button.addEventListener("click", function(){
        const serviceBox = button.closest(".service-item");

        selectedServices.push({
            name: serviceBox.dataset.name,
            price: Number(serviceBox.dataset.price)
        });

        bookingMessage.textContent = "";
        updateCart();
    });
});

document.querySelectorAll(".remove-service").forEach(function(button){
    button.addEventListener("click", function(){
        const serviceBox = button.closest(".service-item");
        const serviceIndex = selectedServices.findIndex(function(service){
            return service.name === serviceBox.dataset.name;
        });

        if (serviceIndex !== -1) {
            selectedServices.splice(serviceIndex, 1);
        }

        updateCart();
    });
});

bookingForm.addEventListener("submit", function(event){
    event.preventDefault();

    if (selectedServices.length === 0) {
        bookingMessage.textContent = "Please add items to the cart first.";
        return;
    }

    bookingMessage.textContent = "Thank you For Booking the Service We will get back to you soon!";

    const bookingDetails = {
        customer_name: document.getElementById("customerName").value,
        customer_email: document.getElementById("customerEmail").value,
        customer_phone: document.getElementById("customerPhone").value,
        selected_services: selectedServices.map(function(service){
            return service.name + " - Rs. " + service.price;
        }).join(", "),
        total_amount: "Rs. " + totalAmount.textContent,
        message: "New laundry service booking request received."
    };

    if (!window.emailjs || emailConfig.publicKey === "YOUR_PUBLIC_KEY") {
        bookingForm.reset();
        selectedServices.length = 0;
        updateCart();
        return;
    }

    emailjs.send(emailConfig.serviceId, emailConfig.templateId, bookingDetails)
        .then(function(){
            bookingForm.reset();
            selectedServices.length = 0;
            updateCart();
        })
        .catch(function(){
            bookingMessage.textContent = "Thank you For Booking the Service We will get back to you soon!";
        });
});

newsletterForm.addEventListener("submit", function(event){
    event.preventDefault();

    const subscriberName = document.getElementById("subscriberName").value.trim();
    newsletterMessage.textContent = "Thank you " + subscriberName + ", you have subscribed successfully!";
    newsletterForm.reset();
});
