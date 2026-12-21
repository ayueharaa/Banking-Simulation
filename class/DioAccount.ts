export abstract class DioAccount {
  private readonly name: string
  private readonly accountNumber: number
  private balance: number = 0
  private status: boolean = true

  constructor(name: string, accountNumber: number){
    this.name = name
    this.accountNumber = accountNumber
  }

  setBalance = (value: number): void => {
    this.balance = this.balance + value
  }

  getName = (): string => {
    return this.name
  }

  deposit = (value: number): void => {
    if(this.validateStatus()){
      console.log('Voce depositou '+ value+' Seu saldo atual é:'+ (this.balance+value))
      this.setBalance(value)
    }
  }

  withdraw = (value: number): void => {
    if(this.validateBalanceWithdraw(value) && this.validateStatus()){
        console.log('Voce sacou '+ value+' Seu saldo atual é:'+ (this.balance-value))
        this.setBalance(-value)
    }else {
      console.log ('Saldo insuficiente.')
    }
    
  }

  getBalance = (): void => {
    console.log(this.balance)
  }

  validateStatus = (): boolean => {
    if (this.status) {
      return this.status
    }

    throw new Error('Conta inválida')
  }

  private validateBalanceWithdraw = (value: number): boolean => {
    if(this.balance > value){
      return true
    }else{
      return false
    }
  }
}
