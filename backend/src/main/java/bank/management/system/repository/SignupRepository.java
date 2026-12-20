package bank.management.system.repository;

import bank.management.system.entity.Signup;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SignupRepository extends JpaRepository<Signup, String> {
}
