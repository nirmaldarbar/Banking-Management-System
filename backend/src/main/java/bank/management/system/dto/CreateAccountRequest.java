package bank.management.system.dto;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.util.List;

/** Signup page 3 - Account Details. */
public record CreateAccountRequest(
        @NotBlank(message = "Fill all the fields") @Size(max = 10, message = "Invalid form number") String formNo,
        @NotBlank(message = "Select an account type")
        @Pattern(regexp = "Saving Account|Fixed Deposit Account|Current Account|Recurring Deposit Account",
                message = "Select a valid account type") String accountType,
        List<@Size(max = 40, message = "Invalid service") String> services,
        @AssertTrue(message = "Please accept the declaration") boolean declarationAccepted
) {
}
