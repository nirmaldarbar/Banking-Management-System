package bank.management.system.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** Signup page 2 - Additional Details. */
public record AdditionalDetailsRequest(
        @NotBlank(message = "Fill all the fields") @Size(max = 10, message = "Invalid form number") String formNo,
        @NotBlank(message = "Fill all the fields") @Size(max = 30, message = "Invalid religion") String religion,
        @NotBlank(message = "Fill all the fields") @Size(max = 30, message = "Invalid category") String category,
        @NotBlank(message = "Fill all the fields") @Size(max = 30, message = "Invalid income") String income,
        @NotBlank(message = "Fill all the fields") @Size(max = 30, message = "Invalid education") String education,
        @NotBlank(message = "Fill all the fields") @Size(max = 30, message = "Invalid occupation") String occupation,
        @NotBlank(message = "Fill all the fields") @Size(max = 20, message = "PAN number is too long") String panNumber,
        @NotBlank(message = "Fill all the fields") @Size(max = 20, message = "Aadhar number is too long") String aadharNumber,
        @NotBlank(message = "Fill all the fields") @Pattern(regexp = "Yes|No", message = "Select Yes or No for Senior Citizen") String seniorCitizen,
        @NotBlank(message = "Fill all the fields") @Pattern(regexp = "Yes|No", message = "Select Yes or No for Existing Account") String existingAccount
) {
}
