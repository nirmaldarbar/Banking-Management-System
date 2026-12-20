package bank.management.system.service;

import bank.management.system.entity.Login;
import bank.management.system.exception.ApiException;
import bank.management.system.repository.LoginRepository;
import bank.management.system.security.SessionStore;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final LoginRepository loginRepository;
    private final PasswordEncoder passwordEncoder;
    private final SessionStore sessionStore;

    public AuthService(LoginRepository loginRepository, PasswordEncoder passwordEncoder, SessionStore sessionStore) {
        this.loginRepository = loginRepository;
        this.passwordEncoder = passwordEncoder;
        this.sessionStore = sessionStore;
    }

    public String login(String cardNumber, String pin) {
        Login login = loginRepository.findByCardNumber(cardNumber.trim())
                .filter(l -> passwordEncoder.matches(pin, l.getPin()))
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Incorrect Card Number or PIN"));
        return sessionStore.create(login.getCardNumber());
    }

    public void logout(String token) {
        sessionStore.invalidate(token);
    }
}
