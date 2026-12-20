package bank.management.system.dto;

/** Returned once after signup. The PIN is only ever shown at this moment. */
public record AccountCreatedResponse(String cardNumber, String pin, String token) {
}
