package bank.management.system.service;

import bank.management.system.dto.AccountCreatedResponse;
import bank.management.system.dto.AdditionalDetailsRequest;
import bank.management.system.dto.CreateAccountRequest;
import bank.management.system.dto.PersonalDetailsRequest;
import bank.management.system.entity.Login;
import bank.management.system.entity.Signup;
import bank.management.system.entity.SignupThree;
import bank.management.system.entity.SignupTwo;
import bank.management.system.exception.ApiException;
import bank.management.system.repository.LoginRepository;
import bank.management.system.repository.SignupRepository;
import bank.management.system.repository.SignupThreeRepository;
import bank.management.system.repository.SignupTwoRepository;
import bank.management.system.security.SessionStore;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.util.List;

@Service
public class SignupService {

    // Same card number range as the original project: 1409963000000000 + random(0..90,000,000)
    private static final long CARD_BASE = 1_409_963_000_000_000L;
    private static final long CARD_RANGE = 90_000_000L;

    private final SignupRepository signupRepository;
    private final SignupTwoRepository signupTwoRepository;
    private final SignupThreeRepository signupThreeRepository;
    private final LoginRepository loginRepository;
    private final PasswordEncoder passwordEncoder;
    private final SessionStore sessionStore;
    private final SecureRandom random = new SecureRandom();

    public SignupService(SignupRepository signupRepository,
                         SignupTwoRepository signupTwoRepository,
                         SignupThreeRepository signupThreeRepository,
                         LoginRepository loginRepository,
                         PasswordEncoder passwordEncoder,
                         SessionStore sessionStore) {
        this.signupRepository = signupRepository;
        this.signupTwoRepository = signupTwoRepository;
        this.signupThreeRepository = signupThreeRepository;
        this.loginRepository = loginRepository;
        this.passwordEncoder = passwordEncoder;
        this.sessionStore = sessionStore;
    }

    /** "APPLICATION FORM NO." shown at the top of page 1. */
    @Transactional(readOnly = true)
    public String nextFormNumber() {
        for (int i = 0; i < 50; i++) {
            String candidate = String.valueOf(1000 + random.nextInt(9000));
            if (!signupRepository.existsById(candidate)) {
                return candidate;
            }
        }
        for (int i = 0; i < 50; i++) { // the 4-digit numbers are running out
            String candidate = String.valueOf(100_000 + random.nextInt(900_000));
            if (!signupRepository.existsById(candidate)) {
                return candidate;
            }
        }
        throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE, "Could not create a form number. Please try again");
    }

    @Transactional
    public void savePersonalDetails(PersonalDetailsRequest r) {
        if (signupRepository.existsById(r.formNo())) {
            throw new ApiException(HttpStatus.CONFLICT, "This form number is already used. Please refresh the page");
        }
        Signup s = new Signup();
        s.setFormNo(r.formNo());
        s.setName(r.name().trim());
        s.setFatherName(r.fatherName().trim());
        s.setDateOfBirth(r.dateOfBirth());
        s.setGender(r.gender());
        s.setEmail(r.email().trim());
        s.setMaritalStatus(r.maritalStatus());
        s.setAddress(r.address().trim());
        s.setCity(r.city().trim());
        s.setPinCode(r.pinCode().trim());
        s.setState(r.state().trim());
        signupRepository.save(s);
    }

    @Transactional
    public void saveAdditionalDetails(AdditionalDetailsRequest r) {
        if (!signupRepository.existsById(r.formNo())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Please complete Page 1 first");
        }
        if (signupTwoRepository.existsById(r.formNo())) {
            throw new ApiException(HttpStatus.CONFLICT, "Page 2 of this form is already submitted");
        }
        SignupTwo s = new SignupTwo();
        s.setFormNo(r.formNo());
        s.setReligion(r.religion());
        s.setCategory(r.category());
        s.setIncome(r.income());
        s.setEducation(r.education());
        s.setOccupation(r.occupation());
        s.setPanNumber(r.panNumber().trim());
        s.setAadharNumber(r.aadharNumber().trim());
        s.setSeniorCitizen(r.seniorCitizen());
        s.setExistingAccount(r.existingAccount());
        signupTwoRepository.save(s);
    }

    /** Creates the card number + PIN, saves them and signs the new customer in. */
    @Transactional
    public AccountCreatedResponse createAccount(CreateAccountRequest r) {
        if (!signupTwoRepository.existsById(r.formNo())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Please complete Page 1 and Page 2 first");
        }
        if (signupThreeRepository.existsById(r.formNo())) {
            throw new ApiException(HttpStatus.CONFLICT, "An account is already created for this form");
        }

        String cardNumber = generateUniqueCardNumber();
        String pin = String.valueOf(1000 + random.nextInt(9000));
        String facility = r.services() == null ? "" : String.join(", ", r.services());

        signupThreeRepository.save(new SignupThree(r.formNo(), r.accountType(), cardNumber, facility));
        loginRepository.save(new Login(r.formNo(), cardNumber, passwordEncoder.encode(pin)));

        return new AccountCreatedResponse(cardNumber, pin, sessionStore.create(cardNumber));
    }

    private String generateUniqueCardNumber() {
        for (int i = 0; i < 20; i++) {
            String card = String.valueOf(CARD_BASE + random.nextLong(CARD_RANGE));
            if (!signupThreeRepository.existsByCardNumber(card)) {
                return card;
            }
        }
        throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE, "Could not create a card number. Please try again");
    }
}
