export function Marca() {
  return (
    <svg className="marca" viewBox="0 0 96 96" aria-hidden="true">
      <path className="m-tigela" d="M12 46H84A36 36 0 0 1 12 46Z" />
      <rect className="m-tigela" x="36" y="80" width="24" height="5" rx="2" />
      <path className="m-aro" d="M14 46H82" />
      <g className="m-vapor">
        <path d="M36 36q-5-6 0-12t0-10" />
        <path d="M50 36q-5-6 0-12t0-10" />
        <path d="M64 36q-5-6 0-12t0-10" />
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <a className="logo" href="#inicio" aria-label="Akai, ir para o começo">
      <Marca />
      <span translate="no">
        <strong>
          Akai<i>.</i>
        </strong>
        <small>Delivery oriental</small>
      </span>
    </a>
  );
}
