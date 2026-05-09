
'use client'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function Booking(){
  const [loading,setLoading]=useState(false)

  async function submit(e:any){
    e.preventDefault()
    setLoading(true)

    const form = new FormData(e.target)

    const body = {
      name: form.get('name'),
      email: form.get('email'),
      service: form.get('service')
    }

    const res = await fetch('/api/booking',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(body)
    })

    if(res.ok){
      toast.success('Booking Submitted')
      e.target.reset()
    } else {
      toast.error('Failed')
    }

    setLoading(false)
  }

  return(
    <section id='booking' style={{padding:'100px 20px'}}>
      <div className='glass' style={{
        maxWidth:'700px',
        margin:'0 auto',
        padding:'40px',
        borderRadius:'30px'
      }}>
        <h2 style={{fontSize:'50px',textAlign:'center'}}>Book Appointment</h2>

        <form onSubmit={submit} style={{
          display:'grid',
          gap:'20px',
          marginTop:'40px'
        }}>
          <input name='name' placeholder='Full Name' style={input}/>
          <input name='email' placeholder='Email' style={input}/>

          <select name='service' style={input}>
            <option>Acrylic Nails</option>
            <option>Gel Nails</option>
            <option>Bridal Nails</option>
          </select>

          <button disabled={loading} style={{
            padding:'16px',
            borderRadius:'999px',
            border:'none',
            background:'#f8d7e8'
          }}>
            {loading ? 'Submitting...' : 'Submit Booking'}
          </button>
        </form>
      </div>
    </section>
  )
}

const input = {
  padding:'16px',
  borderRadius:'16px',
  background:'rgba(255,255,255,0.05)',
  border:'1px solid rgba(255,255,255,0.1)',
  color:'white'
}
