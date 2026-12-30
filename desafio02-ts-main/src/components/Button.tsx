import { Center, Button } from "@chakra-ui/react"
import { Welcome } from "../services/Welcome"

export const BtnComponent  = (login: any) => {
  return(
    <Center><Button onClick={Welcome} colorScheme='teal' size='sm' width='100%' marginTop='5px'>
              Button
            </Button></Center>
  )
}
