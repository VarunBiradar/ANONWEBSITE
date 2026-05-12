package com.anon.ecommerce.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String category;
    private String subcategory;
    
    private Double price;
    private Double originalPrice; // If different from price, means it's on sale
    
    private String imageUrl;
    private String hoverImageUrl;
    
    private Integer rating; // 1-5
    
    // For badges like "sale", "new", "15%"
    private String badge;
    private String badgeColor; // black, pink, etc.
    
    // For Deal of the day / Best sellers
    private Integer soldCount;
    private Integer availableCount;
    
    private Boolean inStock;
    
    // Used to figure out which section of the page to put it in
    // e.g. "NEW_ARRIVAL", "TRENDING", "TOP_RATED", "BEST_SELLER", "DEAL_OF_DAY", "GRID"
    private String section;
    
    @Column(columnDefinition = "TEXT")
    private String description;
}
