package bank.management.system.repository;

import bank.management.system.entity.Login;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface LoginRepository extends JpaRepository<Login, String> {

    Optional<Login> findByCardNumber(String cardNumber);

    /** Locks the account row so two withdrawals at the same time cannot overdraw the balance. */
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select l from Login l where l.cardNumber = :cardNumber")
    Optional<Login> findByCardNumberForUpdate(@Param("cardNumber") String cardNumber);
}
