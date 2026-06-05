const lots = [
  { id: 'A-01', state: 'available', price: '$18.500', area: '320 m2' },
  { id: 'A-02', state: 'reserved', price: '$19.200', area: '340 m2' },
  { id: 'A-03', state: 'sold', price: '$21.000', area: '360 m2' },
  { id: 'B-01', state: 'available', price: '$17.900', area: '315 m2' },
  { id: 'B-02', state: 'available', price: '$22.300', area: '390 m2' },
  { id: 'B-03', state: 'reserved', price: '$20.100', area: '350 m2' },
  { id: 'C-01', state: 'sold', price: '$16.800', area: '300 m2' },
  { id: 'C-02', state: 'available', price: '$23.500', area: '420 m2' },
  { id: 'C-03', state: 'available', price: '$24.100', area: '430 m2' }
];

export default function MapPreview() {
  return (
    <div className="map-shell" aria-label="Vista previa de mapa de lotes">
      <div className="map-topbar">
        <div>
          <p className="eyebrow">Urbanizacion Norte</p>
          <strong>Mapa comercial</strong>
        </div>
        <div className="map-filter">KML activo</div>
      </div>

      <div className="map-canvas">
        <div className="road horizontal" />
        <div className="road vertical" />
        <div className="lot-grid">
          {lots.map((lot) => (
            <button className={`lot ${lot.state}`} type="button" key={lot.id}>
              <span>{lot.id}</span>
              <small>{lot.area}</small>
            </button>
          ))}
        </div>
        <div className="lot-detail">
          <p>Lote B-02</p>
          <strong>$22.300</strong>
          <span>Disponible para reserva</span>
        </div>
      </div>

      <div className="legend">
        <span><i className="dot available" />Disponible</span>
        <span><i className="dot reserved" />Reservado</span>
        <span><i className="dot sold" />Vendido</span>
      </div>
    </div>
  );
}
