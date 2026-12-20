package bank.management.system.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

/** Signup page 1 - Personal Details. */
public record PersonalDetailsRequest(
        @NotBlank(message = "Fill all the fields") @Size(max = 10, message = "Invalid form number") String formNo,
        @NotBlank(message = "Fill all the fields") @Size(max = 100, message = "Name is too long") String name,
        @NotBlank(message = "Fill all the fields") @Size(max = 100, message = "Father's name is too long") String fatherName,
        @NotNull(message = "Fill all the fields") @Past(message = "Date of birth must be in the past") LocalDate dateOfBirth,
        @NotBlank(message = "Fill all the fields") @Pattern(regexp = "Male|Female", message = "Select a valid gender") String gender,
        @NotBlank(message = "Fill all the fields") @Email(message = "Enter a valid email address") @Size(max = 150, message = "Email is too long") String email,
        @NotBlank(message = "Fill all the fields") @Pattern(regexp = "Married|Unmarried|Other", message = "Select a valid marital status") String maritalStatus,
        @NotBlank(message = "Fill all the fields") @Size(max = 255, message = "Address is too long") String address,
        @NotBlank(message = "Fill all the fields") @Size(max = 100, message = "City is too long") String city,
        @NotBlank(message = "Fill all the fields") @Size(max = 10, message = "Pin code is too long") String pinCode,
        @NotBlank(message = "Fill all the fields") @Size(max = 100, message = "State is too long") String state
) {
}
