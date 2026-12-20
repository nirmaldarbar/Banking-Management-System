package bank.management.system.dto;

import jakarta.validation.constraints.NotBlank;

public record LoginRequest(
        @NotBlank(message = "Enter Card Number and PIN") String cardNumber,
        @NotBlank(message = "Enter Card Number and PIN") String pin
) {
}
