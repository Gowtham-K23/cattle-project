// BuyerInquiryRepository.java
package com.cattle.cattlebackend.repository;

import com.cattle.cattlebackend.model.BuyerInquiry;
import com.cattle.cattlebackend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BuyerInquiryRepository extends JpaRepository<BuyerInquiry, Long> {
    List<BuyerInquiry> findByBuyer(User buyer);
}