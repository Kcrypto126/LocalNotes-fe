import React from 'react'
import WelcomeSection from '../returning-user-chunk/welcome-chunk/WelcomeSection'
import StepperForm from '~/Components/UI/draft/StepperForm'
import { useUserStore } from '~/stores/UserStore'

function NewUser() {
    const {user} = useUserStore()
    const userName = user?.name.split(" ")
    const firstName =userName ? userName[0] : undefined 
  return (
    <div className='pt-6'>
        <WelcomeSection userName={firstName ? firstName : ""} />
        <StepperForm title='How it Works' isNew={true}/>
        {/* <StepperForm /> */}
    </div>
  )
}

export default NewUser