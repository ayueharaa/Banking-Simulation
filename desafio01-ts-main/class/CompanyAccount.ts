import { DioAccount } from "./DioAccount"

export class CompanyAccount extends DioAccount {

  constructor(name: string, accountNumber: number, status: boolean){
    super(name, accountNumber)
    status = true
  }

  getLoan = (value: number): void => {
    if(this.validateStatus()){
      console.log('Voce pegou um empréstimo')
      this.setBalance(value)
      console.log ('Seu novo saldo com empréstimo:'+this.getBalance)
    }
  }
}
