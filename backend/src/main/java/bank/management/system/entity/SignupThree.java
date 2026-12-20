package bank.management.system.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/** Page 3 of the application form (Account Details). */
@Entity
@Table(name = "signupthree")
public class SignupThree {

    @Id
    @Column(name = "form_no", length = 10)
    private String formNo;

    @Column(name = "account_type", nullable = false, length = 40)
    private String accountType;

    @Column(name = "card_number", nullable = false, unique = true, length = 16)
    private String cardNumber;

    @Column(name = "facility", length = 255)
    private String facility;

    public SignupThree() {
    }

    public SignupThree(String formNo, String accountType, String cardNumber, String facility) {
        this.formNo = formNo;
        this.accountType = accountType;
        this.cardNumber = cardNumber;
        this.facility = facility;
    }

    public String getFormNo() { return formNo; }
    public void setFormNo(String formNo) { this.formNo = formNo; }
    public String getAccountType() { return accountType; }
    public void setAccountType(String accountType) { this.accountType = accountType; }
    public String getCardNumber() { return cardNumber; }
    public void setCardNumber(String cardNumber) { this.cardNumber = cardNumber; }
    public String getFacility() { return facility; }
    public void setFacility(String facility) { this.facility = facility; }
}
