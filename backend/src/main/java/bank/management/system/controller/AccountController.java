package bank.management.system.controller;

import bank.management.system.dto.AmountRequest;
import bank.management.system.dto.BalanceResponse;
import bank.management.system.dto.ChangePinRequest;
import bank.management.system.dto.MiniStatementResponse;
import bank.management.system.security.AuthInterceptor;
import bank.management.system.service.AccountService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Every endpoint here needs a signed-in session (see AuthInterceptor). */
@RestController
@RequestMapping("/api/account")
public class AccountController {

    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @GetMapping("/balance")
    public BalanceResponse balance(@RequestAttribute(AuthInterceptor.CARD_ATTRIBUTE) String cardNumber) {
        return new BalanceResponse(accountService.balance(cardNumber));
    }

    @PostMapping("/deposit")
    public BalanceResponse deposit(@RequestAttribute(AuthInterceptor.CARD_ATTRIBUTE) String cardNumber,
                                   @Valid @RequestBody AmountRequest request) {
        return new BalanceResponse(accountService.deposit(cardNumber, request.amount()));
    }

    @PostMapping("/withdraw")
    public BalanceResponse withdraw(@RequestAttribute(AuthInterceptor.CARD_ATTRIBUTE) String cardNumber,
                                    @Valid @RequestBody AmountRequest request) {
        return new BalanceResponse(accountService.withdraw(cardNumber, request.amount()));
    }

    @PostMapping("/change-pin")
    public ResponseEntity<Void> changePin(@RequestAttribute(AuthInterceptor.CARD_ATTRIBUTE) String cardNumber,
                                          @Valid @RequestBody ChangePinRequest request) {
        accountService.changePin(cardNumber, request);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/mini-statement")
    public MiniStatementResponse miniStatement(@RequestAttribute(AuthInterceptor.CARD_ATTRIBUTE) String cardNumber) {
        return accountService.miniStatement(cardNumber);
    }
}
