const product = {
    Name: "Computer",
    Price: 2500,
    stock: 15,
    category: "Electronics",
    specifications: {
        processor: "Intel i7",
        RAM: "16GB",
        storage: "512GB SSD"
    },
    displayDetails: function() {
        console.log(`Product Name: ${this.Name}`);
        console.log(`Price: $${this.Price}`);
        console.log(`Stock: ${this.stock} units`);
        console.log(`Category: ${this.category}`);
        console.log("Specifications:");
        for (let spec in this.specifications) {
            console.log(`  ${spec}: ${this.specifications[spec]}`);
        }
    }
        ,isAvailable: function() {
        if(this.stock > 0) {
            console.log("The product is available.");
        } else {
            console.log("The product is out of stock.");
        }
    },
    sell: function(quantity) { 
        if(quantity <= this.stock) {
            this.stock -= quantity;
            console.log(`Sold ${quantity} units. Remaining stock: ${this.stock}`);
        } else {
            console.log("Insufficient stock to complete the sale.");
        }
    }
   

}
product.displayDetails();
product.isAvailable();
product.sell(5);
product.sell(20);
product.displayDetails();

