package bank.management.system.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record ChangePinRequest(
        @NotBlank(message = "Enter New PIN") @Pattern(regexp = "\\d{4}", message = "PIN must be exactly 4 digits") String newPin,
        @NotBlank(message = "Re-Enter New PIN") String confirmPin
) {
}
