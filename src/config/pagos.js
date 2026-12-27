// ============================================================
//  CONFIGURACIÓN DE PAGOS DE BYTESGAMES
//  - WhatsApp de la empresa (para enviar la factura)
//  - Métodos de pago disponibles en el checkout
//  - Datos de las cuentas que se muestran al cliente
// ============================================================

export const WHATSAPP_EMPRESA = '+584140757350';

export const METODOS_PAGO = [
  { id: 'zelle', label: 'Zelle' },
  { id: 'zinli', label: 'Zinli' },
  { id: 'binance', label: 'Binance ID' },
  { id: 'pagomovil', label: 'Transferencia Venezuela / Pago Móvil' },
  { id: 'bancolombia', label: 'Bancolombia / Llave Bre-b' },
];

// Datos de las cuentas para realizar el pago (se muestran en el paso 3)
export const CUENTAS_PAGO = [
  {
    id: 'pagomovil',
    titulo: 'Transferencia Venezuela / Pago Móvil',
    bloques: [
      {
        subtitulo: 'Transferencia bancaria',
        campos: [
          { etiqueta: 'Banco', valor: 'Banco Venezuela' },
          { etiqueta: 'A nombre de', valor: 'Orlando Palencia' },
          { etiqueta: 'C.I', valor: '21320750' },
          { etiqueta: 'Cuenta de ahorro', valor: '0102 0157 8601 00025356' },
        ],
      },
      {
        subtitulo: 'Pago Móvil',
        campos: [
          { etiqueta: 'País', valor: 'Venezuela' },
          { etiqueta: 'Número', valor: '04121024429' },
          { etiqueta: 'C.I', valor: '21320750' },
        ],
      },
    ],
  },
  {
    id: 'binance',
    titulo: 'Binance',
    campos: [
      { etiqueta: 'Email', valor: 'ochobytes11@gmail.com' },
      { etiqueta: 'Pay ID', valor: '178818086' },
      { etiqueta: 'TRC20', valor: 'TWrmaWGQHkubXs27wVgmEuPK4UtSXJiane' },
    ],
  },
  {
    id: 'zinli',
    titulo: 'Zinli',
    campos: [{ etiqueta: 'Correo', valor: 'premiumuser255@gmail.com' }],
  },
  {
    id: 'zelle',
    titulo: 'Zelle',
    campos: [
      { etiqueta: 'Correo', valor: 'Burusitaimca777@gmail.com' },
      { etiqueta: 'A nombre de', valor: 'Antonny Rodriguez' },
    ],
  },
];

export const obtenerMetodoLabel = (metodoId) =>
  METODOS_PAGO.find((m) => m.id === metodoId)?.label || metodoId;
