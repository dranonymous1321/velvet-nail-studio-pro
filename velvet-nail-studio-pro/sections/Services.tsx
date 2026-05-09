
const services = [
  'Acrylic Nails',
  'Gel Nails',
  'Bridal Nail Art',
  'Chrome Nails',
  'Minimalist Nails',
  'Luxury Nail Styling'
]

export default function Services(){
  return(
    <section id='services' style={{padding:'120px 20px'}}>
      <h2 style={{textAlign:'center',fontSize:'50px'}}>Luxury Services</h2>

      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))',
        gap:'20px',
        marginTop:'50px'
      }}>
        {services.map(service=>(
          <div key={service} className='glass'
          style={{
            padding:'30px',
            borderRadius:'30px'
          }}>
            <h3>{service}</h3>
            <p style={{opacity:0.7}}>Premium nail experience with luxury finish.</p>
            <button style={{
              marginTop:'20px',
              padding:'12px 20px',
              borderRadius:'999px',
              border:'none',
              background:'#f8d7e8'
            }}>
              Book Now
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
