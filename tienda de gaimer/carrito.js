css

* {
margin: 0;
padding: 0;
box-sizing: border-box;
}

body {
background: #100818;
color: white;
font-family: Arial, sans-serif;
}

header {
background: #1c1028;
padding: 20px;
display: flex;
justify-content: space-around;
align-items: center;
flex-wrap: wrap;
gap: 15px;
border-bottom: 2px solid #ec4899;
}

header h2 {
color: #ff70c5;
}

nav {
display: flex;
flex-wrap: wrap;
gap: 15px;
}

nav a {
color: white;
text-decoration: none;
font-weight: bold;
}

nav a:hover {
color: #ff70c5;
}

.portada {
text-align: center;
padding: 120px 20px;
background: radial-gradient(circle,#602276,#100818);
}

.portada h1 {
font-size: clamp(32px,6vw,60px);
color: #ff70c5;
text-shadow: 0 0 20px #ec4899;
margin-bottom: 25px;
}

.portada h2 {
color: #d8b4fe;
margin-bottom: 20px;
}

.portada p {
margin-bottom: 20px;
}

.contenido {
padding: 60px 7%;
text-align: center;
}

.contenido h1 {
color: #ff70c5;
margin-bottom: 30px;
}

.contenido h2 {
color: #ff70c5;
margin: 20px;
}

.grid {
display: grid;
grid-template-columns: repeat(auto-fit,minmax(220px,1fr));
gap: 25px;
margin-top: 30px;
}

.producto {
background: #241330;
padding: 20px;
border: 1px solid #c026d3;
border-radius: 18px;
transition: .3s;
}

.producto:hover {
transform: translateY(-8px);
box-shadow: 0 0 20px #ec4899;
}

.producto img {
width: 100%;
height: 180px;
object-fit: cover;
border-radius: 12px;
}

.producto h2 {
color: #ff70c5;
font-size: 21px;
}

.producto h3 {
color: #d8b4fe;
margin: 15px;
}

.boton {
display: inline-block;
background: linear-gradient(45deg,#ec4899,#9333ea);
color: white;
border: none;
padding: 13px 22px;
border-radius: 25px;
text-decoration: none;
cursor: pointer;
margin-top: 15px;
transition: .3s;
}

.boton:hover {
transform: scale(1.08);
box-shadow: 0 0 20px #ec4899;
}

.carrito {
background: #9333ea;
color: white;
border: none;
padding: 12px;
border-radius: 20px;
cursor: pointer;
}

.formulario {
max-width: 500px;
margin: auto;
}

input, textarea {
width: 100%;
padding: 15px;
margin: 10px 0;
background: #241330;
color: white;
border: 1px solid #ec4899;
border-radius: 10px;
}

footer {
background: #1c1028;
color: #ff70c5;
text-align: center;
padding: 25px;
margin-top: 30px;
}

@media(max-width:650px) {
header {
flex-direction: column;
}
nav {
justify-content: center;
}
}