import { useState } from "react"
import CardInfo from "../components/CardInfo"
import { api } from "../api"
import { useEffect, useContext } from "react"
import { useParams } from "react-router/dist/lib/hooks"
import { useNavigate } from "react-router-dom"
import { AppContext } from "../components/AppContext"


interface UserData {
    email: string
    password: string
    name: string
    balance: number
    id: string
}


const ContaInfo = () => { 
    const [ userData, setUserData ] = useState<null | UserData>()
    const navigate = useNavigate()

    const { isLoggedIn } = useContext(AppContext)

    useEffect(() => {
            const getData = async () => {
                const data: any | UserData = await api
                setUserData(data)
            }
    
            getData()
        }, [])

    !isLoggedIn && navigate('/')

    return (
        <>
        <CardInfo mainContent={'Informações da Conta'} content={`Email: ${userData?.email}`} />
        </>
    )
}

export default ContaInfo
