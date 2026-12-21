import { DioAccount } from "./DioAccount"

export class NewTypeAccount extends DioAccount {

  constructor(name: string, accountNumber: number, status: boolean){
    super(name, accountNumber)
    status = true
  }

  newTypeDeposit = (value: number) =>{
    this.deposit(value+10)
  }

}