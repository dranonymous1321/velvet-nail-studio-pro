
export default function Navbar(){
  return(
    <nav style={{
      position:'fixed',
      width:'100%',
      top:0,
      padding:'20px 40px',
      display:'flex',
      justifyContent:'space-between',
      background:'rgba(0,0,0,0.5)',
      backdropFilter:'blur(20px)',
      zIndex:99
    }}>
      <h2>VELVET</h2>
      <div style={{display:'flex',gap:'20px'}}>
        <a href='#services'>Services</a>
        <a href='#booking'>Book</a>
      </div>
    </nav>
  )
}
