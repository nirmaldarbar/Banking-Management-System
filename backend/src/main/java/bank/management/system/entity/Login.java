package bank.management.system.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/** Card number + PIN used on the ATM login screen. The PIN is stored as a BCrypt hash. */
@Entity
@Table(name = "login")
public class Login {

    @Id
    @Column(name = "form_no", length = 10)
    private String formNo;

    @Column(name = "card_number", nullable = false, unique = true, length = 16)
    private String cardNumber;

    @Column(name = "pin", nullable = false, length = 100)
    private String pin;

    public Login() {
    }

    public Login(String formNo, String cardNumber, String pin) {
        this.formNo = formNo;
        this.cardNumber = cardNumber;
        this.pin = pin;
    }

    public String getFormNo() { return formNo; }
    public void setFormNo(String formNo) { this.formNo = formNo; }
    public String getCardNumber() { return cardNumber; }
    public void setCardNumber(String cardNumber) { this.cardNumber = cardNumber; }
    public String getPin() { return pin; }
    public void setPin(String pin) { this.pin = pin; }
}
