# RN Products App

## Descripción
RN Products App es una aplicación móvil desarrollada en React Native que permite gestionar productos y calcular las ventas de esos productos. La aplicación ofrece una interfaz intuitiva para agregar, listar y detallar productos, así como para calcular las ventas totales.

## Estructura del Proyecto
La aplicación está organizada en varias carpetas y archivos, cada uno con una función específica:

- **src/**: Contiene el código fuente de la aplicación.
  - **components/**: Componentes reutilizables de la interfaz de usuario.
    - `ProductCard.tsx`: Muestra la información de un producto.
    - `ProductForm.tsx`: Permite ingresar los detalles de un nuevo producto.
    - `SalesSummary.tsx`: Muestra un resumen de las ventas realizadas.
  - **screens/**: Pantallas de la aplicación.
    - `HomeScreen.tsx`: Pantalla principal que muestra un resumen de productos.
    - `ProductListScreen.tsx`: Lista todos los productos disponibles.
    - `ProductDetailScreen.tsx`: Muestra los detalles de un producto específico.
    - `SalesCalculatorScreen.tsx`: Permite calcular las ventas totales.
  - **navigation/**: Configuración de la navegación entre pantallas.
    - `AppNavigator.tsx`: Configura la navegación de la aplicación.
  - **store/**: Configuración del estado global con Redux.
    - `index.ts`: Configura el store de Redux.
    - `productsSlice.ts`: Maneja el estado de los productos.
  - **services/**: Funciones para interactuar con APIs.
    - `api.ts`: Funciones para obtener y enviar datos de productos.
  - **models/**: Definiciones de tipos y estructuras de datos.
    - `product.ts`: Interfaz que define la estructura de un objeto producto.
  - **hooks/**: Hooks personalizados.
    - `useProducts.ts`: Lógica para manejar productos.
  - **utils/**: Funciones de utilidad.
    - `calculations.ts`: Funciones para realizar cálculos relacionados con las ventas.
  - **styles/**: Estilos globales.
    - `global.ts`: Estilos aplicados a toda la aplicación.

## Instalación
Para instalar las dependencias del proyecto, ejecuta el siguiente comando en la raíz del proyecto:

```
npm install
```

## Ejecución
Para iniciar la aplicación, utiliza el siguiente comando:

```
npm start
```

## Contribuciones
Las contribuciones son bienvenidas. Si deseas contribuir, por favor abre un issue o envía un pull request.

## Licencia
Este proyecto está bajo la Licencia MIT.