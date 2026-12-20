package bank.management.system.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/** Page 2 of the application form (Additional Details). */
@Entity
@Table(name = "signuptwo")
public class SignupTwo {

    @Id
    @Column(name = "form_no", length = 10)
    private String formNo;

    @Column(name = "religion", nullable = false, length = 30)
    private String religion;

    @Column(name = "category", nullable = false, length = 30)
    private String category;

    @Column(name = "income", nullable = false, length = 30)
    private String income;

    @Column(name = "education", nullable = false, length = 30)
    private String education;

    @Column(name = "occupation", nullable = false, length = 30)
    private String occupation;

    @Column(name = "pan_number", nullable = false, length = 20)
    private String panNumber;

    @Column(name = "aadhar_number", nullable = false, length = 20)
    private String aadharNumber;

    @Column(name = "senior_citizen", nullable = false, length = 3)
    private String seniorCitizen;

    @Column(name = "existing_account", nullable = false, length = 3)
    private String existingAccount;

    public SignupTwo() {
    }

    public String getFormNo() { return formNo; }
    public void setFormNo(String formNo) { this.formNo = formNo; }
    public String getReligion() { return religion; }
    public void setReligion(String religion) { this.religion = religion; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getIncome() { return income; }
    public void setIncome(String income) { this.income = income; }
    public String getEducation() { return education; }
    public void setEducation(String education) { this.education = education; }
    public String getOccupation() { return occupation; }
    public void setOccupation(String occupation) { this.occupation = occupation; }
    public String getPanNumber() { return panNumber; }
    public void setPanNumber(String panNumber) { this.panNumber = panNumber; }
    public String getAadharNumber() { return aadharNumber; }
    public void setAadharNumber(String aadharNumber) { this.aadharNumber = aadharNumber; }
    public String getSeniorCitizen() { return seniorCitizen; }
    public void setSeniorCitizen(String seniorCitizen) { this.seniorCitizen = seniorCitizen; }
    public String getExistingAccount() { return existingAccount; }
    public void setExistingAccount(String existingAccount) { this.existingAccount = existingAccount; }
}
