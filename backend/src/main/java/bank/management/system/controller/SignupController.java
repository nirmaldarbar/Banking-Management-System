package bank.management.system.controller;

import bank.management.system.dto.AccountCreatedResponse;
import bank.management.system.dto.AdditionalDetailsRequest;
import bank.management.system.dto.CreateAccountRequest;
import bank.management.system.dto.FormNumberResponse;
import bank.management.system.dto.PersonalDetailsRequest;
import bank.management.system.service.SignupService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/signup")
public class SignupController {

    private final SignupService signupService;

    public SignupController(SignupService signupService) {
        this.signupService = signupService;
    }

    @GetMapping("/form-number")
    public FormNumberResponse formNumber() {
        return new FormNumberResponse(signupService.nextFormNumber());
    }

    @PostMapping("/personal")
    public ResponseEntity<Void> personal(@Valid @RequestBody PersonalDetailsRequest request) {
        signupService.savePersonalDetails(request);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @PostMapping("/additional")
    public ResponseEntity<Void> additional(@Valid @RequestBody AdditionalDetailsRequest request) {
        signupService.saveAdditionalDetails(request);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @PostMapping("/account")
    public ResponseEntity<AccountCreatedResponse> account(@Valid @RequestBody CreateAccountRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(signupService.createAccount(request));
    }
}
