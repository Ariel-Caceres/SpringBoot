package com.crud.products.controller;

import org.springframework.web.bind.annotation.*;

import com.crud.products.service.ProductService;

import com.crud.products.model.Product;

import java.util.List;

@RestController
@RequestMapping("/api/products")

public class ProductController {
    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public List<Product> listProducts() {
        return productService.listProducts();
    }

    @PostMapping
    public Product createProduct(@RequestBody Product product) {
        return productService.createProduct(product);
    }

    // @PutMapping("/{id}")
    // public String testUpdate(@PathVariable Long id) {
    // System.out.println("PUT RECIBIDO: " + id);
    // return "Endpoint PUT funcionando";
    // }

    @PutMapping("/{id}")
    public Product updateProduct(
            @PathVariable Long id,
            @RequestBody Product product) {
        return productService.updateProduct(id, product);
    }

    @DeleteMapping("/{id}")

    public void deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
    }
}
