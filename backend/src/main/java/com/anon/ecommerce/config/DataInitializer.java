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
        // Minimal - New Arrivals
        productRepository.save(Product.builder()
                .name("Relaxed Short full Sleeve T-Shirt").category("Clothes")
                .price(45.0).originalPrice(12.0)
                .imageUrl("/images/products/clothes-1.jpg").hoverImageUrl(null)
                .rating(0).section("NEW_ARRIVAL").inStock(true).build());
        productRepository.save(Product.builder()
                .name("Girls pnk Embro design Top").category("Clothes")
                .price(61.0).originalPrice(9.0)
                .imageUrl("/images/products/clothes-2.jpg").hoverImageUrl(null)
                .rating(0).section("NEW_ARRIVAL").inStock(true).build());
        productRepository.save(Product.builder()
                .name("Black Floral Wrap Midi Skirt").category("Clothes")
                .price(76.0).originalPrice(25.0)
                .imageUrl("/images/products/clothes-3.jpg").hoverImageUrl(null)
                .rating(0).section("NEW_ARRIVAL").inStock(true).build());
        productRepository.save(Product.builder()
                .name("Pure Garment Dyed Cotton Shirt").category("Mens Fashion")
                .price(68.0).originalPrice(31.0)
                .imageUrl("/images/products/shirt-1.jpg").hoverImageUrl(null)
                .rating(0).section("NEW_ARRIVAL").inStock(true).build());

        // Featured (Deal of the Day)
        productRepository.save(Product.builder()
                .name("shampoo, conditioner & facewash packs").category("Cosmetics")
                .price(150.0).originalPrice(200.0)
                .imageUrl("/images/products/shampoo.jpg").hoverImageUrl(null)
                .rating(3).section("DEAL_OF_DAY").inStock(true).soldCount(20).availableCount(40).build());
        productRepository.save(Product.builder()
                .name("Rose Gold diamonds Earring").category("Jewelry")
                .price(1990.0).originalPrice(2000.0)
                .imageUrl("/images/products/jewellery-1.jpg").hoverImageUrl(null)
                .rating(3).section("DEAL_OF_DAY").inStock(true).soldCount(15).availableCount(40).build());

        // Grid - New Products
        productRepository.save(Product.builder()
                .name("Mens Winter Leathers Jackets").category("Jacket")
                .price(48.0).originalPrice(75.0)
                .imageUrl("/images/products/jacket-3.jpg").hoverImageUrl("/images/products/jacket-4.jpg")
                .rating(3).badge("15%").badgeColor("black").section("GRID").inStock(true).build());
        productRepository.save(Product.builder()
                .name("Pure Garment Dyed Cotton Shirt").category("Shirt")
                .price(45.0).originalPrice(56.0)
                .imageUrl("/images/products/shirt-1.jpg").hoverImageUrl("/images/products/shirt-2.jpg")
                .rating(3).badge("sale").badgeColor("black").section("GRID").inStock(true).build());
        productRepository.save(Product.builder()
                .name("MEN Yarn Fleece Full-Zip Jacket").category("Jacket")
                .price(58.0).originalPrice(65.0)
                .imageUrl("/images/products/jacket-5.jpg").hoverImageUrl("/images/products/jacket-6.jpg")
                .rating(3).section("GRID").inStock(true).build());
        productRepository.save(Product.builder()
                .name("Black Floral Wrap Midi Skirt").category("Skirt")
                .price(25.0).originalPrice(35.0)
                .imageUrl("/images/products/clothes-3.jpg").hoverImageUrl("/images/products/clothes-4.jpg")
                .rating(5).badge("new").badgeColor("pink").section("GRID").inStock(true).build());
        productRepository.save(Product.builder()
                .name("Casual Men's Brown shoes").category("Casual")
                .price(99.0).originalPrice(105.0)
                .imageUrl("/images/products/shoe-2.jpg").hoverImageUrl("/images/products/shoe-2_1.jpg")
                .rating(5).section("GRID").inStock(true).build());
        productRepository.save(Product.builder()
                .name("Pocket Watch Leather Pouch").category("Watches")
                .price(150.0).originalPrice(170.0)
                .imageUrl("/images/products/watch-3.jpg").hoverImageUrl("/images/products/watch-4.jpg")
                .rating(3).badge("sale").badgeColor("black").section("GRID").inStock(true).build());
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
