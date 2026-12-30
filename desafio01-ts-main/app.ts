import { CompanyAccount } from './class/CompanyAccount'
import { PeopleAccount } from './class/PeopleAccount'
import { NewTypeAccount } from './class/NewType'

const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Nath', 10)

peopleAccount.deposit(10)
peopleAccount.getBalance()
peopleAccount.getName()
peopleAccount.setBalance(13)
peopleAccount.withdraw(20)
peopleAccount.validateStatus()

const companyAccount: CompanyAccount = new CompanyAccount ('TesteCompany', 12, true)

companyAccount.deposit (20)
companyAccount.getBalance ()
companyAccount.getLoan (40)
companyAccount.getName()
companyAccount.setBalance(10)
companyAccount.withdraw (40)
companyAccount.validateStatus ()

const newTypeAccount : NewTypeAccount =  new NewTypeAccount ('TesteNewType', 15, true)

newTypeAccount.deposit (1)
newTypeAccount.getBalance ()
newTypeAccount.getName ()
newTypeAccount.newTypeDeposit (10)
newTypeAccount.setBalance (21)
newTypeAccount.validateStatus ()
newTypeAccount.withdraw (30)

