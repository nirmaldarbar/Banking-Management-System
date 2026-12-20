<<<<<<< HEAD
# Bank Management System (ATM)

Converted from a Java Swing desktop app to a web app:

| Layer    | Technology                                   |
|----------|----------------------------------------------|
| Frontend | React 18 + Vite + Tailwind CSS + React Router |
| Backend  | Spring Boot 3 (Java 17), Spring Data JPA, REST |
| Database | MySQL 8 (database name: `bankSystem`)         |

All screens, colours, labels, button positions and the full flow of the original project are kept.

```
bank-management-system/
├── backend/     Spring Boot REST API   (http://localhost:8080)
├── frontend/    React + Tailwind UI    (http://localhost:5173)
└── database/    schema.sql (optional - the tables are created automatically)
```

## 1. Requirements

* JDK 17 or newer
* Maven 3.9+ (or open `backend/` in IntelliJ / Eclipse / VS Code - they bring Maven along)
* Node.js 18+ and npm
* MySQL 8 running on `localhost:3306`

## 2. Run it

**Backend**

```bash
cd backend
# Windows (cmd):   set DB_USERNAME=root  &  set DB_PASSWORD=your_mysql_password
# Linux / macOS:   export DB_USERNAME=root DB_PASSWORD=your_mysql_password
mvn spring-boot:run
```

(or just edit `spring.datasource.username/password` in `backend/src/main/resources/application.properties`).
The database `bankSystem` and the tables `signup`, `signuptwo`, `signupthree`, `login`, `bank` are created on the first start.

**Frontend** (new terminal)

```bash
cd frontend
npm install
npm run dev
```

Open <http://localhost:5173>. The Vite dev server forwards `/api/*` to the backend, so no CORS setup is needed.

## 3. Old class -> new page

| Swing class        | React page (`frontend/src/pages`) | Route                       | API                                   |
|--------------------|-----------------------------------|-----------------------------|---------------------------------------|
| `Login`            | `Login.jsx`                       | `/login`                    | `POST /api/auth/login`                |
| `Signup`           | `SignupPersonal.jsx`              | `/signup`                   | `GET /api/signup/form-number`, `POST /api/signup/personal` |
| `Signup2`          | `SignupAdditional.jsx`            | `/signup/additional/:formNo`| `POST /api/signup/additional`         |
| `Signup3`          | `SignupAccount.jsx`               | `/signup/account/:formNo`   | `POST /api/signup/account`            |
| `main_Class`       | `MainMenu.jsx`                    | `/atm`                      | -                                     |
| `Deposit`          | `Deposit.jsx`                     | `/deposit`                  | `POST /api/account/deposit`           |
| `Withdrawl`        | `Withdraw.jsx`                    | `/withdraw`                 | `POST /api/account/withdraw`          |
| `FastCash`         | `FastCash.jsx`                    | `/fast-cash`                | `POST /api/account/withdraw`          |
| `Pin`              | `PinChange.jsx`                   | `/pin-change`               | `POST /api/account/change-pin`        |
| `BalanceEnquriy`   | `BalanceEnquiry.jsx`              | `/balance`                  | `GET /api/account/balance`            |
| `mini`             | `components/MiniStatement.jsx`    | pop-up on `/atm`            | `GET /api/account/mini-statement`     |
| `Connn` (JDBC)     | Spring Data JPA repositories      |                             |                                       |
| `JOptionPane`      | `components/DialogProvider.jsx`   |                             |                                       |

## 4. What is intentionally different from the Swing version

These are fixes for real problems in the original code; the screens and the flow are unchanged.

1. **No SQL injection.** The original built SQL by joining strings (`"... where pin = '" + pin + "'"`), so a card number like `' or '1'='1` logged anybody in. All queries now go through JPA with bound parameters.
2. **Account is identified by the card number, not by the PIN.** In the original the `bank` table was linked by `pin`, so two customers with the same 4-digit PIN shared one balance. The `bank` table now stores `card_number`. Changing the PIN no longer has to rewrite old transactions.
3. **PIN is stored as a BCrypt hash** (the original kept it as plain text and a hard-coded MySQL password in `Connn.java`). The PIN is shown once, right after signup, exactly like the original dialog.
4. **Login session.** After sign-in the API hands out a token; every `/api/account/*` call needs it, and it expires after 15 minutes of inactivity (`app.session.timeout-minutes`). The original had no check at all, anybody could call the screens directly.
5. **Withdrawal rules are really enforced** on the server: amount must be a positive whole number, maximum Rs. 10,000 (the screen already said so, but the old code never checked it), and the balance is checked inside a database transaction with a row lock so two parallel withdrawals cannot overdraw.
6. **Signup bugs fixed:**
   * Page 3 saved only the *first* ticked service (an `else if` chain) - now all ticked services are saved.
   * Page 2 read "Existing Account" from the "Senior Citizen" radio buttons - now they are two separate groups.
   * Page 1 only checked that *Name* was filled and stored the text `null` for missing gender / marital status - now every field is required.
   * Card number / PIN are generated on the server and are always 16 / 4 digits (the old `abs(nextLong() % n)` maths could give odd values).
7. Spelling fixed on screen: `ENETR`, `Withdrawl`, `Insuffient`, `Additonal`, `Doctrate`, `Uptp`.
8. `transaction_date` / `transaction_type` column names instead of `date` / `type` (reserved-word safe).

The name printed on the mini statement ("TechCoder A.V") is kept; change it with `app.bank-name` in `application.properties`.

## 5. API summary

| Method | URL | Auth | Body | Response |
|--------|-----|------|------|----------|
| GET  | `/api/signup/form-number` | no | - | `{ formNo }` |
| POST | `/api/signup/personal` | no | name, fatherName, dateOfBirth (`yyyy-MM-dd`), gender, email, maritalStatus, address, city, pinCode, state, formNo | 201 |
| POST | `/api/signup/additional` | no | formNo, religion, category, income, education, occupation, panNumber, aadharNumber, seniorCitizen, existingAccount | 201 |
| POST | `/api/signup/account` | no | formNo, accountType, services[], declarationAccepted | `{ cardNumber, pin, token }` |
| POST | `/api/auth/login` | no | cardNumber, pin | `{ token }` |
| POST | `/api/auth/logout` | token | - | 204 |
| GET  | `/api/account/balance` | token | - | `{ balance }` |
| POST | `/api/account/deposit` | token | `{ amount }` | `{ balance }` |
| POST | `/api/account/withdraw` | token | `{ amount }` | `{ balance }` |
| POST | `/api/account/change-pin` | token | `{ newPin, confirmPin }` | 204 |
| GET  | `/api/account/mini-statement` | token | - | `{ bankName, cardNumber, transactions[], balance }` |

Send the token as `Authorization: Bearer <token>`. Errors always look like `{ "message": "Insufficient Balance" }`.

## 6. Production build

```bash
cd frontend && npm run build        # static files in frontend/dist
cd backend  && mvn clean package    # backend/target/bank-management-system-1.0.0.jar
```

Host `dist/` on any static server and set `VITE_API_BASE_URL` (see `frontend/.env.example`) to the backend URL before building;
add that site's address to `app.cors.allowed-origins`.

## 7. Phones

The ATM screens use the original 1550x830 picture with pixel-exact buttons. On wide screens the whole picture is scaled to fit the window;
on phones the view zooms in on the ATM glass so the buttons stay tappable.
=======
# Banking-Management-System



## Getting started

To make it easy for you to get started with GitLab, here's a list of recommended next steps.

Already a pro? Just edit this README.md and make it your own. Want to make it easy? [Use the template at the bottom](#editing-this-readme)!

## Add your files

* [Create](https://docs.gitlab.com/user/project/repository/web_editor/#create-a-file) or [upload](https://docs.gitlab.com/user/project/repository/web_editor/#upload-a-file) files
* [Add files using the command line](https://docs.gitlab.com/topics/git/add_files/#add-files-to-a-git-repository) or push an existing Git repository with the following command:

```
cd existing_repo
git remote add origin https://gitlab.com/nirmaldarbar7754/banking-management-system.git
git branch -M main
git push -uf origin main
```

## Integrate with your tools

* [Set up project integrations](https://gitlab.com/nirmaldarbar7754/banking-management-system/-/settings/integrations)

## Collaborate with your team

* [Invite team members and collaborators](https://docs.gitlab.com/user/project/members/)
* [Create a new merge request](https://docs.gitlab.com/user/project/merge_requests/creating_merge_requests/)
* [Automatically close issues from merge requests](https://docs.gitlab.com/user/project/issues/managing_issues/#closing-issues-automatically)
* [Enable merge request approvals](https://docs.gitlab.com/user/project/merge_requests/approvals/)
* [Set auto-merge](https://docs.gitlab.com/user/project/merge_requests/auto_merge/)

## Test and Deploy

Use the built-in continuous integration in GitLab.

* [Get started with GitLab CI/CD](https://docs.gitlab.com/ci/quick_start/)
* [Analyze your code for known vulnerabilities with Static Application Security Testing (SAST)](https://docs.gitlab.com/user/application_security/sast/)
* [Deploy to Kubernetes, Amazon EC2, or Amazon ECS using Auto Deploy](https://docs.gitlab.com/topics/autodevops/requirements/)
* [Use pull-based deployments for improved Kubernetes management](https://docs.gitlab.com/user/clusters/agent/)
* [Set up protected environments](https://docs.gitlab.com/ci/environments/protected_environments/)

***

# Editing this README

When you're ready to make this README your own, just edit this file and use the handy template below (or feel free to structure it however you want - this is just a starting point!). Thanks to [makeareadme.com](https://www.makeareadme.com/) for this template.

## Suggestions for a good README

Every project is different, so consider which of these sections apply to yours. The sections used in the template are suggestions for most open source projects. Also keep in mind that while a README can be too long and detailed, too long is better than too short. If you think your README is too long, consider utilizing another form of documentation rather than cutting out information.

## Name
Choose a self-explaining name for your project.

## Description
Let people know what your project can do specifically. Provide context and add a link to any reference visitors might be unfamiliar with. A list of Features or a Background subsection can also be added here. If there are alternatives to your project, this is a good place to list differentiating factors.

## Badges
On some READMEs, you may see small images that convey metadata, such as whether or not all the tests are passing for the project. You can use Shields to add some to your README. Many services also have instructions for adding a badge.

## Visuals
Depending on what you are making, it can be a good idea to include screenshots or even a video (you'll frequently see GIFs rather than actual videos). Tools like ttygif can help, but check out Asciinema for a more sophisticated method.

## Installation
Within a particular ecosystem, there may be a common way of installing things, such as using Yarn, NuGet, or Homebrew. However, consider the possibility that whoever is reading your README is a novice and would like more guidance. Listing specific steps helps remove ambiguity and gets people to using your project as quickly as possible. If it only runs in a specific context like a particular programming language version or operating system or has dependencies that have to be installed manually, also add a Requirements subsection.

## Usage
Use examples liberally, and show the expected output if you can. It's helpful to have inline the smallest example of usage that you can demonstrate, while providing links to more sophisticated examples if they are too long to reasonably include in the README.

## Support
Tell people where they can go to for help. It can be any combination of an issue tracker, a chat room, an email address, etc.

## Roadmap
If you have ideas for releases in the future, it is a good idea to list them in the README.

## Contributing
State if you are open to contributions and what your requirements are for accepting them.

For people who want to make changes to your project, it's helpful to have some documentation on how to get started. Perhaps there is a script that they should run or some environment variables that they need to set. Make these steps explicit. These instructions could also be useful to your future self.

You can also document commands to lint the code or run tests. These steps help to ensure high code quality and reduce the likelihood that the changes inadvertently break something. Having instructions for running tests is especially helpful if it requires external setup, such as starting a Selenium server for testing in a browser.

## Authors and acknowledgment
Show your appreciation to those who have contributed to the project.

## License
For open source projects, say how it is licensed.

## Project status
If you have run out of energy or time for your project, put a note at the top of the README saying that development has slowed down or stopped completely. Someone may choose to fork your project or volunteer to step in as a maintainer or owner, allowing your project to keep going. You can also make an explicit request for maintainers.
>>>>>>> 9d35d3006e333ee3bb51e08b041ac44eec65b697
