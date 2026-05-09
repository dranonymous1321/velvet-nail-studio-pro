
'use client'
import { motion } from 'framer-motion'

export default function Hero(){
  return(
    <section style={{
      minHeight:'100vh',
      display:'flex',
      alignItems:'center',
      justifyContent:'center',
      textAlign:'center',
      padding:'20px',
      background:'linear-gradient(to bottom,#111,#1a1a1a)'
    }}>
      <motion.div
      initial={{opacity:0,y:50}}
      animate={{opacity:1,y:0}}
      transition={{duration:1}}
      className='glass'
      style={{
        padding:'60px',
        borderRadius:'30px',
        maxWidth:'900px'
      }}>
        <p style={{color:'#f8d7e8',letterSpacing:'5px'}}>LUXURY NAIL STUDIO</p>
        <h1 style={{fontSize:'70px',lineHeight:1.1}}>
          Luxury Nails Designed To Match Your Beauty
        </h1>
        <p style={{opacity:0.7}}>
          Premium nail art, bridal nails, gel extensions and luxury beauty styling.
        </p>

        <div style={{
          display:'flex',
          justifyContent:'center',
          gap:'20px',
          marginTop:'30px',
          flexWrap:'wrap'
        }}>
          <button style={{
            padding:'16px 30px',
            borderRadius:'999px',
            border:'none',
            background:'#f8d7e8'
          }}>
            Book Appointment
          </button>

          <button style={{
            padding:'16px 30px',
            borderRadius:'999px',
            border:'1px solid rgba(255,255,255,0.2)',
            background:'transparent',
            color:'white'
          }}>
            Explore Designs
          </button>
        </div>
      </motion.div>
    </section>
  )
}
