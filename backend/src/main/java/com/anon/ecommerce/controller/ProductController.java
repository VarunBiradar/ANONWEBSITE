package com.anon.ecommerce.controller;

import com.anon.ecommerce.model.Product;
import com.anon.ecommerce.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductRepository productRepository;

    @GetMapping
    public List<Product> getAllProducts(
            @RequestParam(required = false) String section,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String subcategory
    ) {
        List<Product> products = productRepository.findAll();

        if (section != null && !section.isEmpty()) {
            products = products.stream()
                    .filter(p -> p.getSection() != null && p.getSection().equalsIgnoreCase(section))
                    .toList();
        }

        if (category != null && !category.isEmpty()) {
            products = products.stream()
                    .filter(p -> p.getCategory() != null && p.getCategory().equalsIgnoreCase(category))
                    .toList();
        }

        if (subcategory != null && !subcategory.isEmpty()) {
            products = products.stream()
                    .filter(p -> p.getSubcategory() != null && p.getSubcategory().equalsIgnoreCase(subcategory))
                    .toList();
        }

        return products;
    }

    @GetMapping("/search")
    public List<Product> searchProducts(@RequestParam String q) {
        return productRepository.findByNameContainingIgnoreCase(q);
    }
    
    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return productRepository.findById(id).orElse(null);
    }
}
