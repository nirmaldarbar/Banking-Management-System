package bank.management.system.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record AmountRequest(
        @NotNull(message = "Please enter the Amount")
        @Min(value = 1, message = "Amount must be greater than zero")
        @Max(value = 1_000_000_000L, message = "Amount is too large")
        Long amount
) {
}
