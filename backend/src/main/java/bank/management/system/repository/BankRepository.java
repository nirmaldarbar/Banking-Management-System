package bank.management.system.repository;

import bank.management.system.entity.BankTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface BankRepository extends JpaRepository<BankTransaction, Long> {

    List<BankTransaction> findByCardNumberOrderByTransactionDateAscIdAsc(String cardNumber);

    @Query("select coalesce(sum(b.amount), 0L) from BankTransaction b "
            + "where b.cardNumber = :cardNumber and b.transactionType = :type")
    long totalByType(@Param("cardNumber") String cardNumber, @Param("type") String type);
}
