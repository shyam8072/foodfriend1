// Menu data with Tamil names
        const menuItems = [
            {
                id: 1,
                name: "Idly",
                tamilName: "இட்லி",
                price: 10,
                image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
            },
            {
                id: 2,
                name: "Dosa",
                tamilName: "தோசை",
                price: 30,
                image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
            },
            {
                id: 3,
                name: "Vada",
                tamilName: "வடை",
                price: 8,
                image: "https://imageslash.com/photo-1589302164727-6c8bcf18fbf1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
            },
            {
                id: 4,
                name: "Puttu",
                tamilName: "புட்டு",
                price: 30,
                image: "https://images.unsplash.com/photo-1633918723081-cbf5c604d9ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
            },
            {
                id: 5,
                name: "Poori",
                tamilName: "பூரி",
                price: 40,
                image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
            },
            {
                id: 6,
                name: "Coffee",
                tamilName: "காபி",
                price: 15,
                image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
            },
            {
                id: 7,
                name: "Tea",
                tamilName: "தேநீர்",
                price: 10,
                image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
            },
            {
                id: 8,
                name: "Parotta",
                tamilName: "பரோட்டா",
                price: 15,
                image: "https://c0.wallpaperflare.com/preview/483/210/436/indian-traditional-food-parotta.jpg"
            },
            {
                id: 9,
                name: "Chapatti",
                tamilName: "சப்பாத்தி",
                price: 30,
                image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
            }
        ];

        // Cart data
        let cart = [];
        
        // Sales data storage
        let salesData = JSON.parse(localStorage.getItem('restaurantSalesData')) || {
            totalRevenue: 0,
            monthlySales: Array(12).fill(0),
            itemSales: {}
        };

        // DOM Elements
        const menuGrid = document.getElementById('menu-grid');
        const orderItems = document.getElementById('order-items');
        const subtotalElement = document.getElementById('subtotal');
        const totalElement = document.getElementById('total');
        const payNowBtn = document.getElementById('pay-now-btn');
        const generateInvoiceBtn = document.getElementById('generate-invoice-btn');
        const clearCartBtn = document.getElementById('clear-cart-btn');
        const salesReportBtn = document.getElementById('sales-report-btn');
        const paymentModal = document.getElementById('payment-modal');
        const closeModal = document.querySelectorAll('.close-modal');
        const confirmPaymentBtn = document.getElementById('confirm-payment');
        const paymentAmount = document.getElementById('payment-amount');
        const invoice = document.getElementById('invoice');
        const invoiceItems = document.getElementById('invoice-items');
        const invoiceTotal = document.getElementById('invoice-total');
        const invoiceDate = document.getElementById('invoice-date');
        const printInvoiceBtn = document.getElementById('print-invoice-btn');
        const closeInvoiceBtn = document.getElementById('close-invoice-btn');
        const salesReportModal = document.getElementById('sales-report-modal');
        const closeReportBtn = document.getElementById('close-report-btn');
        const totalRevenue = document.getElementById('total-revenue');
        const popularItem = document.getElementById('popular-item');
        const salesMonths = document.getElementById('sales-months');
        const cartCount = document.querySelector('.cart-count');

        // Initialize the application
        function init() {
            renderMenu();
            renderCart();
            setupEventListeners();
        }

        // Render menu items
        function renderMenu() {
            menuGrid.innerHTML = '';
            
            menuItems.forEach(item => {
                const menuItemElement = document.createElement('div');
                menuItemElement.className = 'menu-item';
                menuItemElement.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <h3>${item.name}</h3>
                    <div class="tamil-name">(${item.tamilName})</div>
                    <div class="price">₹${item.price}.00</div>
                    <button class="add-btn" data-id="${item.id}">Add</button>
                `;
                menuGrid.appendChild(menuItemElement);
            });
            
            // Add event listeners to Add buttons
            document.querySelectorAll('.add-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const itemId = parseInt(this.getAttribute('data-id'));
                    addToCart(itemId);
                });
            });
        }

        // Add item to cart
        function addToCart(itemId) {
            const item = menuItems.find(i => i.id === itemId);
            if (!item) return;
            
            const existingItem = cart.find(i => i.id === itemId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    ...item,
                    quantity: 1
                });
            }
            
            renderCart();
            updateCartCount();
        }

        // Render cart items
        function renderCart() {
            orderItems.innerHTML = '';
            
            if (cart.length === 0) {
                orderItems.innerHTML = '<p class="empty-order-message">No items in order. Select items from the menu.</p>';
                updateCartSummary();
                return;
            }
            
            cart.forEach(item => {
                const orderItemElement = document.createElement('div');
                orderItemElement.className = 'order-item';
                orderItemElement.innerHTML = `
                    <div class="item-info">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="item-details">
                            <h4>${item.name}</h4>
                            <div class="item-tamil-name">(${item.tamilName})</div>
                            <div class="item-price">₹${item.price}.00 each</div>
                        </div>
                    </div>
                    <div class="item-controls">
                        <div class="quantity-control">
                            <button class="quantity-btn minus" data-id="${item.id}">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn plus" data-id="${item.id}">+</button>
                        </div>
                        <button class="remove-item" data-id="${item.id}">Remove</button>
                    </div>
                `;
                orderItems.appendChild(orderItemElement);
            });
            
            updateCartSummary();
            
            // Add event listeners to quantity buttons
            document.querySelectorAll('.quantity-btn.minus').forEach(button => {
                button.addEventListener('click', function() {
                    const itemId = parseInt(this.getAttribute('data-id'));
                    updateQuantity(itemId, -1);
                });
            });
            
            document.querySelectorAll('.quantity-btn.plus').forEach(button => {
                button.addEventListener('click', function() {
                    const itemId = parseInt(this.getAttribute('data-id'));
                    updateQuantity(itemId, 1);
                });
            });
            
            document.querySelectorAll('.remove-item').forEach(button => {
                button.addEventListener('click', function() {
                    const itemId = parseInt(this.getAttribute('data-id'));
                    removeFromCart(itemId);
                });
            });
        }

        // Update item quantity in cart
        function updateQuantity(itemId, change) {
            const item = cart.find(i => i.id === itemId);
            if (!item) return;
            
            item.quantity += change;
            
            if (item.quantity <= 0) {
                removeFromCart(itemId);
            } else {
                renderCart();
                updateCartCount();
            }
        }

        // Remove item from cart
        function removeFromCart(itemId) {
            cart = cart.filter(item => item.id !== itemId);
            renderCart();
            updateCartCount();
        }

        // Update cart summary
        function updateCartSummary() {
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const total = subtotal;
            
            subtotalElement.textContent = `₹${subtotal}.00`;
            totalElement.textContent = `₹${total}.00`;
            
            paymentAmount.textContent = `₹${total}.00`;
        }

        // Update cart count in header
        function updateCartCount() {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            if (cartCount) {
                cartCount.textContent = totalItems;
            }
        }

        // Setup event listeners
        function setupEventListeners() {
            // Pay Now button
            payNowBtn.addEventListener('click', () => {
                if (cart.length === 0) {
                    alert('Your cart is empty. Add some items before proceeding to payment.');
                    return;
                }
                paymentModal.style.display = 'flex';
            });
            
            // Generate Invoice button
            generateInvoiceBtn.addEventListener('click', () => {
                if (cart.length === 0) {
                    alert('Your cart is empty. Add some items before generating an invoice.');
                    return;
                }
                generateInvoice();
            });
            
            // Clear Cart button
            clearCartBtn.addEventListener('click', () => {
                if (cart.length === 0) {
                    alert('Your cart is already empty.');
                    return;
                }
                if (confirm('Are you sure you want to clear your cart?')) {
                    cart = [];
                    renderCart();
                    updateCartCount();
                }
            });
            
            // Sales Report button
            salesReportBtn.addEventListener('click', () => {
                showSalesReport();
            });
            
            // Close modals
            closeModal.forEach(button => {
                button.addEventListener('click', () => {
                    paymentModal.style.display = 'none';
                    salesReportModal.style.display = 'none';
                });
            });
            
            // Confirm payment
            confirmPaymentBtn.addEventListener('click', () => {
                // In a real app, this would process the payment
                alert('Payment successful! Thank you for your order.');
                paymentModal.style.display = 'none';
                
                // Record the sale for reporting
                recordSale();
                
                // Clear the cart
                cart = [];
                renderCart();
                updateCartCount();
            });
            
            // Print invoice
            printInvoiceBtn.addEventListener('click', () => {
                window.print();
            });
            
            // Close invoice
            closeInvoiceBtn.addEventListener('click', () => {
                invoice.style.display = 'none';
            });
            
            // Close report
            closeReportBtn.addEventListener('click', () => {
                salesReportModal.style.display = 'none';
            });
        }

        // Generate invoice
        function generateInvoice() {
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const total = subtotal;
            
            // Set invoice date
            const now = new Date();
            invoiceDate.textContent = now.toLocaleDateString();
            
            // Populate invoice items
            invoiceItems.innerHTML = '';
            cart.forEach(item => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${item.name} (${item.tamilName})</td>
                    <td>${item.quantity}</td>
                    <td>₹${item.price}.00</td>
                    <td>₹${(item.price * item.quantity)}.00</td>
                `;
                invoiceItems.appendChild(row);
            });
            
            // Set invoice total
            invoiceTotal.textContent = `₹${total}.00`;
            
            // Show invoice
            invoice.style.display = 'block';
            invoice.scrollIntoView({ behavior: 'smooth' });
        }

        // Record sale for reporting
        function recordSale() {
            const currentMonth = new Date().getMonth();
            const orderTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            // Update sales data
            salesData.totalRevenue += orderTotal;
            salesData.monthlySales[currentMonth] += orderTotal;
            
            // Update item sales
            cart.forEach(item => {
                if (!salesData.itemSales[item.name]) {
                    salesData.itemSales[item.name] = 0;
                }
                salesData.itemSales[item.name] += item.quantity;
            });
            
            // Save to localStorage
            localStorage.setItem('restaurantSalesData', JSON.stringify(salesData));
        }

        // Show sales report
        function showSalesReport() {
            // Update report data
            totalRevenue.textContent = `₹${salesData.totalRevenue}.00`;
            
            // Find most popular item
            let popularItemName = '-';
            let maxQuantity = 0;
            
            Object.entries(salesData.itemSales).forEach(([itemName, quantity]) => {
                if (quantity > maxQuantity) {
                    maxQuantity = quantity;
                    popularItemName = itemName;
                }
            });
            
            popularItem.textContent = popularItemName;
            
            // Generate sales months
            generateSalesMonths();
            
            // Show the modal
            salesReportModal.style.display = 'flex';
        }

        // Generate sales months
        function generateSalesMonths() {
            const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                               'July', 'August', 'September', 'October', 'November', 'December'];
            
            salesMonths.innerHTML = '';
            
            salesData.monthlySales.forEach((amount, index) => {
                const monthRow = document.createElement('div');
                monthRow.className = 'month-row';
                monthRow.innerHTML = `
                    <span class="month-name">${monthNames[index]}</span>
                    <span class="month-amount">₹${amount}.00</span>
                `;
                salesMonths.appendChild(monthRow);
            });
        }

        // Initialize the app
        document.addEventListener('DOMContentLoaded', init);




        