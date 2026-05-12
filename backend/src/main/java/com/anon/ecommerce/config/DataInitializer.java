package com.anon.ecommerce.config;

import com.anon.ecommerce.model.BlogPost;
import com.anon.ecommerce.model.Category;
import com.anon.ecommerce.model.Product;
import com.anon.ecommerce.repository.BlogPostRepository;
import com.anon.ecommerce.repository.CategoryRepository;
import com.anon.ecommerce.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final BlogPostRepository blogPostRepository;

    @Override
    public void run(String... args) throws Exception {
        if (productRepository.count() == 0) {
            seedCategories();
            seedProducts();
            seedBlogPosts();
        }
    }

    private void seedCategories() {
        categoryRepository.saveAll(List.of(
            Category.builder().name("Clothes").iconUrl("./assets/images/icons/dress.svg").itemCount(53).build(),
            Category.builder().name("Footwear").iconUrl("./assets/images/icons/shoes.svg").itemCount(45).build(),
            Category.builder().name("Jewelry").iconUrl("./assets/images/icons/jewelry.svg").itemCount(46).build(),
            Category.builder().name("Perfume").iconUrl("./assets/images/icons/perfume.svg").itemCount(12).build(),
            Category.builder().name("Cosmetics").iconUrl("./assets/images/icons/cosmetics.svg").itemCount(68).build(),
            Category.builder().name("Glasses").iconUrl("./assets/images/icons/glasses.svg").itemCount(50).build(),
            Category.builder().name("Bags").iconUrl("./assets/images/icons/bag.svg").itemCount(62).build(),
            Category.builder().name("Watches").iconUrl("./assets/images/icons/watch.svg").itemCount(27).build()
        ));
    }

    private void seedProducts() {
        String dummyDesc = "This is a detailed description of the product. It includes material information, sizing, and styling tips to ensure the best fit and look. Enjoy the premium quality and exceptional comfort it provides.";
        
        // --- SEEDING MAIN FEATURED PRODUCTS ---
        
        // Minimal - New Arrivals
        productRepository.save(Product.builder()
                .name("Relaxed Short full Sleeve T-Shirt").category("Women's").subcategory("Shirt")
                .price(3600.0).originalPrice(960.0)
                .imageUrl("/images/products/clothes-1.jpg").hoverImageUrl(null)
                .rating(0).section("NEW_ARRIVAL").inStock(true).description(dummyDesc).build());
        productRepository.save(Product.builder()
                .name("Girls pnk Embro design Top").category("Women's").subcategory("Shirt")
                .price(4880.0).originalPrice(720.0)
                .imageUrl("/images/products/clothes-2.jpg").hoverImageUrl(null)
                .rating(0).section("NEW_ARRIVAL").inStock(true).description(dummyDesc).build());
        productRepository.save(Product.builder()
                .name("Black Floral Wrap Midi Skirt").category("Women's").subcategory("shorts & jeans")
                .price(6080.0).originalPrice(2000.0)
                .imageUrl("/images/products/clothes-3.jpg").hoverImageUrl(null)
                .rating(0).section("NEW_ARRIVAL").inStock(true).description(dummyDesc).build());
        productRepository.save(Product.builder()
                .name("Pure Garment Dyed Cotton Shirt").category("Men's").subcategory("Shirt")
                .price(5440.0).originalPrice(2480.0)
                .imageUrl("/images/products/shirt-1.jpg").hoverImageUrl(null)
                .rating(0).section("NEW_ARRIVAL").inStock(true).description(dummyDesc).build());

        // Featured (Deal of the Day)
        productRepository.save(Product.builder()
                .name("shampoo, conditioner & facewash packs").category("Cosmetics")
                .price(12000.0).originalPrice(16000.0)
                .imageUrl("/images/products/shampoo.jpg").hoverImageUrl(null)
                .rating(3).section("DEAL_OF_DAY").inStock(true).soldCount(20).availableCount(40).description("A complete hair and face care pack containing our best-selling shampoo, conditioner, and face wash. Refreshing, nourishing, and made from natural ingredients.").build());
        productRepository.save(Product.builder()
                .name("Rose Gold diamonds Earring").category("Jewelry")
                .price(159200.0).originalPrice(160000.0)
                .imageUrl("/images/products/jewellery-1.jpg").hoverImageUrl(null)
                .rating(3).section("DEAL_OF_DAY").inStock(true).soldCount(15).availableCount(40).description("Stunning rose gold diamond earrings perfect for any special occasion. Exquisitely crafted to add a touch of elegance to your attire.").build());

        // --- BATCH SEEDING FOR SIDEBAR COUNTS ---

        // Shirts
        String[] shirtImages = {"/images/products/shirt-1.jpg", "/images/products/shirt-2.jpg", "/images/products/clothes-1.jpg", "/images/products/clothes-2.jpg"};
        String[] shirtNames = {"Premium Cotton Shirt", "Slim Fit Oxford", "Casual Denim Shirt", "Formal White Shirt", "Linen Summer Shirt", "Striped Party Wear"};
        for (int i = 0; i < 12; i++) {
            productRepository.save(Product.builder()
                    .name(shirtNames[i % shirtNames.length] + " " + (i / shirtNames.length + 1))
                    .category(i % 2 == 0 ? "Men's" : "Women's").subcategory("Shirt")
                    .price(1500.0 + (i * 250)).originalPrice(2000.0 + (i * 250))
                    .imageUrl(shirtImages[i % shirtImages.length])
                    .rating(4).section("GRID").inStock(true).description(dummyDesc).build());
        }

        // Shorts & Jeans
        String[] bottomImages = {"/images/products/shorts-1.jpg", "/images/products/shorts-2.jpg", "/images/products/clothes-3.jpg", "/images/products/clothes-4.jpg"};
        String[] bottomNames = {"Classic Denim Jeans", "Casual Cargo Shorts", "Slim Fit Chinos", "Regular Fit Trousers"};
        for (int i = 0; i < 8; i++) {
            productRepository.save(Product.builder()
                    .name(bottomNames[i % bottomNames.length] + " " + (i / bottomNames.length + 1))
                    .category(i % 2 == 0 ? "Men's" : "Women's").subcategory("shorts & jeans")
                    .price(2500.0 + (i * 300)).originalPrice(3500.0 + (i * 300))
                    .imageUrl(bottomImages[i % bottomImages.length])
                    .rating(5).section("GRID").inStock(true).description(dummyDesc).build());
        }

        // Jackets
        String[] jacketImages = {"/images/products/jacket-1.jpg", "/images/products/jacket-2.jpg", "/images/products/jacket-3.jpg", "/images/products/jacket-4.jpg", "/images/products/jacket-5.jpg", "/images/products/jacket-6.jpg"};
        for (int i = 0; i < 6; i++) {
            productRepository.save(Product.builder()
                    .name("Urban Explorer Jacket " + (i + 1))
                    .category("Men's").subcategory("jacket")
                    .price(5000.0 + (i * 500)).originalPrice(7000.0 + (i * 500))
                    .imageUrl(jacketImages[i])
                    .rating(4).section("GRID").inStock(true).description(dummyDesc).build());
        }

        // Footwear
        String[] shoeImages = {"/images/products/shoe-1.jpg", "/images/products/shoe-2.jpg", "/images/products/shoe-3.jpg", "/images/products/shoe-4.jpg", "/images/products/shoe-5.jpg", "/images/products/sports-1.jpg", "/images/products/sports-2.jpg"};
        for (int i = 0; i < 10; i++) {
            String sub = i < 5 ? "Sports" : "Formal";
            productRepository.save(Product.builder()
                    .name(sub + " Series " + (i % 5 + 1))
                    .category("Footwear").subcategory(sub)
                    .price(3000.0 + (i * 400)).originalPrice(4500.0 + (i * 400))
                    .imageUrl(shoeImages[i % shoeImages.length])
                    .rating(5).section("GRID").inStock(true).description(dummyDesc).build());
        }

        // Jewelry
        String[] jewelryImages = {"/images/products/jewellery-1.jpg", "/images/products/jewellery-2.jpg", "/images/products/jewellery-3.jpg"};
        for (int i = 0; i < 6; i++) {
            String sub = i % 2 == 0 ? "Earrings" : "Rings";
            productRepository.save(Product.builder()
                    .name("Exquisite " + sub + " " + (i / 2 + 1))
                    .category("Jewelry").subcategory(sub)
                    .price(15000.0 + (i * 2000)).originalPrice(18000.0 + (i * 2000))
                    .imageUrl(jewelryImages[i % jewelryImages.length])
                    .rating(5).section("GRID").inStock(true).description(dummyDesc).build());
        }

        // Perfume
        productRepository.save(Product.builder()
                .name("Luxury Midnight Scent").category("Perfume").subcategory("Perfume")
                .price(8500.0).originalPrice(10000.0)
                .imageUrl("/images/products/perfume.jpg")
                .rating(5).section("GRID").inStock(true).description(dummyDesc).build());
    }

    private void seedBlogPosts() {
        blogPostRepository.saveAll(List.of(
            BlogPost.builder().title("Clothes Retail KPIs 2021 Guide for Clothes Executives.").category("Fashion").author("Mr Admin").publishDate("Apr 06, 2022").imageUrl("/images/blog-1.jpg").build(),
            BlogPost.builder().title("Curbside fashion Trends: How to Win the Pickup Battle.").category("Clothes").author("Mr Robin").publishDate("Jan 18, 2022").imageUrl("/images/blog-2.jpg").build(),
            BlogPost.builder().title("EBT vendors: Claim Your Share of SNAP Online Revenue.").category("Shoes").author("Mr Selsa").publishDate("Feb 10, 2022").imageUrl("/images/blog-3.jpg").build(),
            BlogPost.builder().title("Curbside fashion Trends: How to Win the Pickup Battle.").category("Electronics").author("Mr Pawar").publishDate("Mar 15, 2022").imageUrl("/images/blog-4.jpg").build()
        ));
    }
}
