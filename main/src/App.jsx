import { useState } from 'react'
import './App.css'
import Button from './Button'
import FormInput from './Input'

function App() {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setmMessage] = useState('')
  const [submitted, setSubmitted] =useState(false)


const handleSubmit = (e) => {
    e.preventDefault()
    console.log({ name, email, message })
    setSubmitted(true)


    setTimeout(() => {
      setName('')
      setEmail('')
      setmMessage('')
      setSubmitted(false)
    }, 2000)
  }


 
  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px' }}>
      <h1>Contact Form</h1>
      

        {submitted ? (
          <div> Sucess! We have received your message. </div>
        ) : (
          <form onSubmit={handleSubmit}>
          <FormInput 
            label="Name:" 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          />
          <FormInput
          label='Email:'
          type='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}>
          </FormInput>

          <FormInput
          label={'message'}
          type={'text'}
          value={message}
          onChange={(e) => setmMessage(e.target.value)}
          />

         

           
            <Button text="Send Message" backgroundColor="blue" type="submit" />


          </form>
        )}

    </div>
    

    
  )
}

export default App
