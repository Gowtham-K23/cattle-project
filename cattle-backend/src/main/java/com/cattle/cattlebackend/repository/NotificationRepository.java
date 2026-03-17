// NotificationRepository.java
package com.cattle.cattlebackend.repository;

import com.cattle.cattlebackend.model.Notification;
import com.cattle.cattlebackend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByUserOrderByCreatedAtDesc(User user);
    long countByUserAndIsReadFalse(User user);
}