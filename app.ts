import { CompanyAccount } from "./class/CompanyAccount";
import { PeopleAccount } from "./class/PeopleAccount";
import { GlobalAccount } from "./class/GlobalAccount";

// EXECUTING COMPANY ACCOUNT:
const companyAccount: CompanyAccount = new CompanyAccount("Dio", 2);
console.log(companyAccount);
companyAccount.getLoan(1500);

// EXECUTING PEOPLE ACCOUNT:
const peopleAccount: PeopleAccount = new PeopleAccount(123, "Bia", 1);
console.log(peopleAccount);
peopleAccount.deposit(100);
peopleAccount.withdraw(200);
peopleAccount.withdraw(50);

// EXECUTING GLOBAL ACCOUNT:
const globalAccountInstance: GlobalAccount = new GlobalAccount("Mary", 3);
console.log(globalAccountInstance); // Corrected variable name
globalAccountInstance.deposit(100); // Corrected: Calling deposit on the instance
