package com.CodeWrite.Fullstack.repository;

import com.CodeWrite.Fullstack.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User,Long> {
}
