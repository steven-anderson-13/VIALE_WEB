export const API_CONFIG = {
  BASE_URL: 'https://api-viale.serverapi-viale.com.pe',

  ENDPOINTS: {
    AUTH: {
      LOGIN: '/api/Auth/login',
      CREAR_USUARIO: '/api/Auth/CrearUsuario',
      ACTUALIZAR_USUARIO: '/api/Auth/ActualizarUsuario',
      USUARIOS: '/api/Auth/Usuarios',
      USUARIO: '/api/Auth/Usuario'
    },

    FACTURAS: {
      NUMERO_COMPROBANTE: '/api/Facturas/NumeroComprobante',
      CREAR: '/api/Facturas/Crear'
    },

    ENTRADAS: {
      RUC_PROVEEDOR: '/api/Entradas/RucProveedor'
    }
  }
};
