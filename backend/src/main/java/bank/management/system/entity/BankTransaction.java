package bank.management.system.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

/** One deposit or withdrawal. Balance = sum(deposits) - sum(withdrawals). */
@Entity
@Table(name = "bank", indexes = @Index(name = "idx_bank_card_number", columnList = "card_number"))
public class BankTransaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "card_number", nullable = false, length = 16)
    private String cardNumber;

    @Column(name = "transaction_date", nullable = false)
    private LocalDateTime transactionDate;

    @Column(name = "transaction_type", nullable = false, length = 15)
    private String transactionType;

    @Column(name = "amount", nullable = false)
    private long amount;

    public BankTransaction() {
    }

    public BankTransaction(String cardNumber, LocalDateTime transactionDate, String transactionType, long amount) {
        this.cardNumber = cardNumber;
        this.transactionDate = transactionDate;
        this.transactionType = transactionType;
        this.amount = amount;
    }

    public Long getId() { return id; }
    public String getCardNumber() { return cardNumber; }
    public void setCardNumber(String cardNumber) { this.cardNumber = cardNumber; }
    public LocalDateTime getTransactionDate() { return transactionDate; }
    public void setTransactionDate(LocalDateTime transactionDate) { this.transactionDate = transactionDate; }
    public String getTransactionType() { return transactionType; }
    public void setTransactionType(String transactionType) { this.transactionType = transactionType; }
    public long getAmount() { return amount; }
    public void setAmount(long amount) { this.amount = amount; }
}
