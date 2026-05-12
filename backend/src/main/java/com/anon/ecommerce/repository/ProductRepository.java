package com.anon.ecommerce.repository;

import com.anon.ecommerce.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findBySection(String section);
    List<Product> findByCategoryIgnoreCase(String category);
    List<Product> findBySubcategoryIgnoreCase(String subcategory);
    List<Product> findByNameContainingIgnoreCase(String name);
}
