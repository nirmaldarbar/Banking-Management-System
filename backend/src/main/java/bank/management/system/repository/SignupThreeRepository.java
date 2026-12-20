package bank.management.system.repository;

import bank.management.system.entity.SignupThree;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SignupThreeRepository extends JpaRepository<SignupThree, String> {

    boolean existsByCardNumber(String cardNumber);
}
