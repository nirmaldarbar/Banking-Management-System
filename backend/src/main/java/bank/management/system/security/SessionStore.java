package bank.management.system.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Keeps the signed-in ATM sessions in memory. A session is identified by a random token
 * and expires after a period of inactivity (like a real ATM). Restarting the server signs everybody out.
 */
@Component
public class SessionStore {

    private record Session(String cardNumber, Instant expiresAt) {
    }

    private final Map<String, Session> sessions = new ConcurrentHashMap<>();
    private final SecureRandom random = new SecureRandom();
    private final Duration timeout;

    public SessionStore(@Value("${app.session.timeout-minutes:15}") long timeoutMinutes) {
        this.timeout = Duration.ofMinutes(timeoutMinutes);
    }

    public String create(String cardNumber) {
        purgeExpired();
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);
        String token = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
        sessions.put(token, new Session(cardNumber, Instant.now().plus(timeout)));
        return token;
    }

    /** Returns the card number for a valid token and extends the session. */
    public Optional<String> resolve(String token) {
        Session session = sessions.get(token);
        if (session == null) {
            return Optional.empty();
        }
        Instant now = Instant.now();
        if (session.expiresAt().isBefore(now)) {
            sessions.remove(token);
            return Optional.empty();
        }
        sessions.put(token, new Session(session.cardNumber(), now.plus(timeout)));
        return Optional.of(session.cardNumber());
    }

    public void invalidate(String token) {
        if (token != null) {
            sessions.remove(token);
        }
    }

    private void purgeExpired() {
        Instant now = Instant.now();
        sessions.values().removeIf(s -> s.expiresAt().isBefore(now));
    }
}
