export default function Card({imagen, titulo, descripcion, OnClick}) { 
    return (
    <div className="bg-white rounded-lg p-4 shadow-md max-w-sm mx-auto overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300" onClick={OnClick}>
      <img
        className="w-full h-48 object-cover"
        src={ imagen }
        alt="Placeholder"
      />
      <div className="p-4"></div>
      <h3 className="text-log font-semibold">{ titulo }</h3>
      <span className=""></span>
      <p className="text-gray-600"> {descripcion} </p>
    </div>
  )
}
