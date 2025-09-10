import { useState, useEffect } from 'react'
import Card from './componentes/card'
import axios from 'axios'

export default function App() {
  const [tarjetas, setTarjetas] = useState([])
  const [popupData, setPopupData] = useState(null)
  useEffect(() => {
    axios
      .get('http://localhost:4000/tarjetas')
      .then((response) => {
        setTarjetas(response.data)
      })
      .catch((error) => {
        console.error('Error fetching data:', error)
      })
  }, [])
  console.log(tarjetas)

  const data = tarjetas

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold mb-6 text-center">bloodline sparda</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tarjetas.map((swords) => (
          <Card
            onClick={() => setTarjetas(swords)}
            key={swords.id}
            imagen={swords.imagen}
            titulo={swords.titulo}
            descripcion={swords.descripcion}
          />
        ))}
      </div>
      {popupData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-4"></div>
          <button className="mb-4" onClick={() => setPopupData(null)}>
            cerrar
          </button>
          <img
            className="w-full h-48 object-cover"
            src={popupData?.imagen}
            alt="popupData.titulo"
          />
          <h2 className="text-lg font-semibold">{popupData?.titulo}</h2>
          <p className="text-gray-600">{popupData?.descripcion}</p>
        </div>
      )}
    </div>
  )
}
