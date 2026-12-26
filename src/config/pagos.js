// ============================================================
//  CONFIGURACIÓN DE PAGOS DE BYTESGAMES
//  - WhatsApp de la empresa (para enviar la factura)
//  - Métodos de pago disponibles en el checkout
//  - Datos de las cuentas que se muestran al cliente
//  - Configuración visual de la pasarela de pago DEMO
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

// ============================================================
//  PASARELA DE PAGO (DEMO LOCAL)
//  Cada método simula una entidad bancaria distinta.
//  No se capturan ni se envían credenciales reales.
// ============================================================
export const PASARELA_BANCOS = {
  zelle: {
    id: 'zelle',
    nombre: 'Zelle',
    entidad: 'Zelle® · Bank of America (Demo)',
    banco: 'Zelle / Bank of America',
    tipoCuenta: 'Correo Zelle',
    titular: 'Antonny Rodriguez',
    cuenta: 'Burusitaimca777@gmail.com',
    extra: [],
    iniciales: 'Z',
    color: '#6d28d9',
    descripcion: 'Transferencia instantánea entre cuentas bancarias de EE. UU.',
    usuarioEtiqueta: 'Correo Zelle',
    usuarioValor: (cliente) => cliente.correo || cliente.telefono,
  },
  zinli: {
    id: 'zinli',
    nombre: 'Zinli',
    entidad: 'Zinli Wallet (Demo)',
    banco: 'Zinli',
    tipoCuenta: 'Billetera digital',
    titular: 'BytesGames',
    cuenta: 'premiumuser255@gmail.com',
    extra: [],
    iniciales: 'Zi',
    color: '#0e9f8a',
    descripcion: 'Billetera digital para transferencias al instante.',
    usuarioEtiqueta: 'Correo Zinli',
    usuarioValor: (cliente) => cliente.correo || cliente.telefono,
  },
  binance: {
    id: 'binance',
    nombre: 'Binance ID',
    entidad: 'Binance (Demo)',
    banco: 'Binance',
    tipoCuenta: 'Pay ID',
    titular: 'BytesGames',
    cuenta: '178818086',
    extra: [
      { etiqueta: 'Email', valor: 'ochobytes11@gmail.com' },
      { etiqueta: 'Red TRC20', valor: 'TWrmaWGQHkubXs27wVgmEuPK4UtSXJiane' },
    ],
    iniciales: 'B',
    color: '#eab308',
    descripcion: 'Transferencia por Pay ID o red TRC20.',
    usuarioEtiqueta: 'Correo / Pay ID',
    usuarioValor: (cliente) => cliente.correo || cliente.telefono,
  },
  pagomovil: {
    id: 'pagomovil',
    nombre: 'Transferencia Venezuela / Pago Móvil',
    entidad: 'Banco de Venezuela (Demo)',
    banco: 'Banco de Venezuela',
    tipoCuenta: 'Cuenta de ahorro',
    titular: 'Orlando Palencia',
    cuenta: '0102 0157 8601 00025356',
    extra: [
      { etiqueta: 'Pago Móvil', valor: '04121024429' },
      { etiqueta: 'C.I', valor: '21320750' },
    ],
    iniciales: 'BDV',
    color: '#2563eb',
    descripcion: 'Transferencia bancaria o pago móvil en bolívares.',
    usuarioEtiqueta: 'Cédula / usuario',
    usuarioValor: (cliente) => cliente.telefono || cliente.correo,
  },
  bancolombia: {
    id: 'bancolombia',
    nombre: 'Bancolombia / Llave Bre-b',
    entidad: 'Bancolombia (Demo)',
    banco: 'Bancolombia',
    tipoCuenta: 'Llave Bre-b (demo)',
    titular: 'BytesGames',
    cuenta: '000 123 4567',
    extra: [],
    iniciales: 'BC',
    color: '#111827',
    descripcion: 'Transferencia por llave Bre-b o cuenta Bancolombia.',
    usuarioEtiqueta: 'Usuario / llave',
    usuarioValor: (cliente) => cliente.correo || cliente.telefono,
    notaDemo: 'Los datos de esta cuenta son de demostración.',
  },
};

export const obtenerBancoPasarela = (metodoId) =>
  PASARELA_BANCOS[metodoId] || PASARELA_BANCOS.zelle;

export const obtenerMetodoLabel = (metodoId) =>
  METODOS_PAGO.find((m) => m.id === metodoId)?.label || metodoId;
