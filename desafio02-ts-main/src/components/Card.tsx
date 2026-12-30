import { 
  Center,
  ChakraProvider,
  Input,
  Box
} from '@chakra-ui/react'

import {BtnComponent} from './Button'

export const Card = () => {
  return(
    <ChakraProvider>
      <Box minHeight='100vh' backgroundColor='#9413dc' padding='25px'>
        <Box backgroundColor='#FFFFFF' borderRadius='25px' padding='15px' >
          <Center>
            <h1>Faça o login</h1>
          </Center>
          <Input placeholder="email" />
          <Input placeholder="password" />
          <Center>
            <BtnComponent>console.log('TESTE BOTAO')</BtnComponent>
          </Center>
        </Box>
      </Box>
    </ChakraProvider>
  )
}