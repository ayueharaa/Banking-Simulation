import { Welcome } from "./Welcome"

describe('Welcome', () => {

    const mockAlert = jest.fn()
    window.alert = mockAlert

    it('Deve exibir um alert com boas vindas', () => {
        Welcome()
        expect(mockAlert).toHaveBeenCalledWith('Seja Bem Vindo!')
    })
})