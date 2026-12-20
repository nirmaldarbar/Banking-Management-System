package bank.management.system.service;

import bank.management.system.dto.ChangePinRequest;
import bank.management.system.dto.MiniStatementResponse;
import bank.management.system.dto.TransactionDto;
import bank.management.system.entity.BankTransaction;
import bank.management.system.entity.Login;
import bank.management.system.exception.ApiException;
import bank.management.system.repository.BankRepository;
import bank.management.system.repository.LoginRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AccountService {

    public static final String DEPOSIT = "Deposit";
    public static final String WITHDRAWAL = "Withdrawal";
    public static final long MAX_WITHDRAWAL = 10_000L;

    private final BankRepository bankRepository;
    private final LoginRepository loginRepository;
    private final PasswordEncoder passwordEncoder;
    private final String bankName;

    public AccountService(BankRepository bankRepository,
                          LoginRepository loginRepository,
                          PasswordEncoder passwordEncoder,
                          @Value("${app.bank-name:Bank}") String bankName) {
        this.bankRepository = bankRepository;
        this.loginRepository = loginRepository;
        this.passwordEncoder = passwordEncoder;
        this.bankName = bankName;
    }

    @Transactional(readOnly = true)
    public long balance(String cardNumber) {
        return currentBalance(cardNumber);
    }

    @Transactional
    public long deposit(String cardNumber, long amount) {
        lockAccount(cardNumber);
        bankRepository.save(new BankTransaction(cardNumber, LocalDateTime.now(), DEPOSIT, amount));
        return currentBalance(cardNumber);
    }

    @Transactional
    public long withdraw(String cardNumber, long amount) {
        if (amount > MAX_WITHDRAWAL) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Maximum withdrawal is Rs. 10,000");
        }
        lockAccount(cardNumber);
        if (currentBalance(cardNumber) < amount) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Insufficient Balance");
        }
        bankRepository.save(new BankTransaction(cardNumber, LocalDateTime.now(), WITHDRAWAL, amount));
        return currentBalance(cardNumber);
    }

    @Transactional
    public void changePin(String cardNumber, ChangePinRequest request) {
        if (!request.newPin().equals(request.confirmPin())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Entered PIN does not match");
        }
        Login login = lockAccount(cardNumber);
        login.setPin(passwordEncoder.encode(request.newPin()));
    }

    @Transactional(readOnly = true)
    public MiniStatementResponse miniStatement(String cardNumber) {
        List<TransactionDto> transactions = bankRepository
                .findByCardNumberOrderByTransactionDateAscIdAsc(cardNumber).stream()
                .map(t -> new TransactionDto(t.getTransactionDate(), t.getTransactionType(), t.getAmount()))
                .toList();
        String masked = cardNumber.substring(0, 4) + "XXXXXXXX" + cardNumber.substring(12);
        return new MiniStatementResponse(bankName, masked, transactions, currentBalance(cardNumber));
    }

    private Login lockAccount(String cardNumber) {
        return loginRepository.findByCardNumberForUpdate(cardNumber)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Account not found. Please sign in again"));
    }

    private long currentBalance(String cardNumber) {
        return bankRepository.totalByType(cardNumber, DEPOSIT) - bankRepository.totalByType(cardNumber, WITHDRAWAL);
    }
}
