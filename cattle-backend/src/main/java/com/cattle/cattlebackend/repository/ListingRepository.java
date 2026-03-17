// ListingRepository.java
package com.cattle.cattlebackend.repository;

import com.cattle.cattlebackend.model.Listing;
import com.cattle.cattlebackend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ListingRepository extends JpaRepository<Listing, Long> {
    List<Listing> findBySeller(User seller);
    List<Listing> findByIsHealthyTrueAndStatus(Listing.ListingStatus status);
}