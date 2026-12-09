
package com.crud.products.service;

import com.crud.products.model.Product;
import com.crud.products.repository.ProductRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> listProducts() {
        return productRepository.findAll();
    }

    public Product getProductById(Long id) {
        Product productExist = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
        return productExist;
    }

    public Product createProduct(Product product) {

        return productRepository.save(product);
    }

    public Product updateProduct(Long id, Product product) {
        System.out.println("Intentando actualizar producto ID: " + id);

        Product productExist = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        productExist.setName(product.getName());
        productExist.setPrice(product.getPrice());
        productExist.setStock(product.getStock());

        return productRepository.save(productExist);
    }

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }
}
