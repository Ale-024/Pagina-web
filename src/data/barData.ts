import heroBarImg from '../assets/images/logo.jpeg';
import localImg from '../assets/images/local.jpeg';
import barraImg from '../assets/images/barra.jpeg';
import galleryFiestaImg from '../assets/images/catrachos_gallery_fiesta_1795630447545.jpg';
import tequilaWhiskyImg from '../assets/images/catrachos_tequila_whisky_1795630447774.jpg';
import vodkaCoctelesImg from '../assets/images/catrachos_vodka_cocteles_1795630447654.jpg';
import refrescosFriosImg from '../assets/images/catrachos_refrescos_frios_1795634422034.jpg';

import coronaImg from '../assets/images/corona.png';
import ultraImg from '../assets/images/ultra.png';
import barenaImg from '../assets/images/barena.png';
import caguamaImg from '../assets/images/caguama.png';
import salvavidaImg from '../assets/images/salvavidas.png';
import imperialImg from '../assets/images/imperial.png';
import modeloImg from '../assets/images/modelo.png';
import vodkaImg from '../assets/images/vodka.png';
import buchanansImg from '../assets/images/bucana.png';
import tequila1800Img from '../assets/images/1800.png';
import granMaloImg from '../assets/images/granmalo.png';
import jaranaImg from '../assets/images/JARANA.png';
import cocacolaImg from '../assets/images/cocacola.png';
import frescaImg from '../assets/images/fresca.png';
import uvaImg from '../assets/images/uva.png';
import canadaDryImg from '../assets/images/canadadry.png';

import video1Url from '../assets/images/video1.mp4';
import video2Url from '../assets/images/video2.mp4';
import video3Url from '../assets/images/video3.mp4';
import video4Url from '../assets/images/video4.mp4';
import video5Url from '../assets/images/video5.mp4';
import video6Url from '../assets/images/video6.mp4';
import video7Url from '../assets/images/video7.mp4';

export type ProductCategory =
  | 'Cervezas'
  | 'Tequilas'
  | 'Whisky'
  | 'Vodka'
  | 'Refrescos';

export interface Product {
  id: number;
  nombre: string;
  categoria: ProductCategory;
  descripcion: string;
  caracteristicas: string;
  precio: string;
  destacado: boolean;
  imagen: string;
  imageFit?: 'cover' | 'contain';
}

export interface ScheduleItem {
  id: string;
  dias: string;
  horario: string;
  destacado?: boolean;
}

export interface VenueConfig {
  nombre: string;
  slogan: string;
  direccion: string;
  codigoUbicacion: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  whatsapp: string;
  horarios: ScheduleItem[];
  metodosPago: string[];
}

export const GENERATED_IMAGES = {
  heroBar: heroBarImg,
  local: localImg,
  barra: barraImg,
  galleryFiesta: galleryFiestaImg,
  tequilaWhisky: tequilaWhiskyImg,
  vodkaCocteles: vodkaCoctelesImg,
  refrescosFrios: refrescosFriosImg,
  video: video1Url,
  corona: coronaImg,
  ultra: ultraImg,
  barena: barenaImg,
  caguama: caguamaImg,
  salvavida: salvavidaImg,
  imperial: imperialImg,
  modelo: modeloImg,
  vodka: vodkaImg,
  buchanans: buchanansImg,
  tequila1800: tequila1800Img,
  granMalo: granMaloImg,
  jarana: jaranaImg,
  cocacola: cocacolaImg,
  fresca: frescaImg,
  uva: uvaImg,
  canadaDry: canadaDryImg,
} as const;

export interface GalleryVideoItem {
  id: string;
  src: string;
  title: string;
  column: 'left' | 'right';
  aspectClass: string;
}

export const GALLERY_VIDEOS: GalleryVideoItem[] = [
  {
    id: 'video1',
    src: video1Url,
    title: 'Ambiente en Catrachos Bar · Video 1',
    column: 'left',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'video2',
    src: video2Url,
    title: 'Noches en Catrachos Bar · Video 2',
    column: 'left',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'video3',
    src: video3Url,
    title: 'Barra y bebidas frías · Video 3',
    column: 'left',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'video4',
    src: video4Url,
    title: 'Música y fiesta · Video 4',
    column: 'left',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'video5',
    src: video5Url,
    title: 'Recorrido del local · Video 5',
    column: 'right',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'video6',
    src: video6Url,
    title: 'Compartiendo en el bar · Video 6',
    column: 'right',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'video7',
    src: video7Url,
    title: 'Noches de fin de semana · Video 7',
    column: 'right',
    aspectClass: 'aspect-[4/5]',
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    nombre: 'Cerveza Corona',
    categoria: 'Cervezas',
    descripcion:
      'Cerveza mexicana de sabor ligero y refrescante, ideal para disfrutar en momentos de relajación, reuniones y ocasiones especiales.',
    caracteristicas: 'Tipo lager, en botella.',
    precio: 'L. 50.00',
    destacado: true,
    imagen: GENERATED_IMAGES.corona,
    imageFit: 'contain',
  },
  {
    id: 2,
    nombre: 'Cerveza Ultra',
    categoria: 'Cervezas',
    descripcion:
      'Cerveza ligera y refrescante, pensada para quienes prefieren una bebida de sabor suave para disfrutar en diferentes ocasiones.',
    caracteristicas: 'Botella o lata según variedad.',
    precio: 'L. 50.00',
    destacado: true,
    imagen: GENERATED_IMAGES.ultra,
    imageFit: 'contain',
  },
  {
    id: 3,
    nombre: 'Cerveza Barena',
    categoria: 'Cervezas',
    descripcion:
      'Cerveza hondureña de sabor suave y refrescante, ideal para acompañar comidas y compartir en reuniones con amigos.',
    caracteristicas: 'Tipo lager, botella o lata.',
    precio: 'L. 40.00',
    destacado: true,
    imagen: GENERATED_IMAGES.barena,
    imageFit: 'contain',
  },
  {
    id: 4,
    nombre: 'Cerveza Caguama',
    categoria: 'Cervezas',
    descripcion:
      'Presentación de cerveza de mayor tamaño, ideal para quienes buscan una opción para compartir o disfrutar durante reuniones y convivencias.',
    caracteristicas: 'Botella grande (940 ml a 1 litro).',
    precio: 'L. 70.00',
    destacado: false,
    imagen: GENERATED_IMAGES.caguama,
    imageFit: 'cover',
  },
  {
    id: 5,
    nombre: 'Cerveza SalvaVida',
    categoria: 'Cervezas',
    descripcion:
      'Cerveza hondureña refrescante, ideal para disfrutar en reuniones, celebraciones o acompañando comidas.',
    caracteristicas: 'Tipo lager, botella o lata.',
    precio: 'L. 40.00',
    destacado: true,
    imagen: GENERATED_IMAGES.salvavida,
    imageFit: 'contain',
  },
  {
    id: 6,
    nombre: 'Cerveza Imperial',
    categoria: 'Cervezas',
    descripcion:
      'Cerveza de sabor agradable y refrescante, ideal para disfrutar en reuniones, celebraciones o para acompañar diferentes platillos.',
    caracteristicas: 'Tipo lager, diferentes presentaciones.',
    precio: 'L. 40.00',
    destacado: false,
    imagen: GENERATED_IMAGES.imperial,
    imageFit: 'contain',
  },
  {
    id: 7,
    nombre: 'Cerveza Modelo',
    categoria: 'Cervezas',
    descripcion:
      'Cerveza mexicana reconocida por su sabor equilibrado, ideal para quienes buscan una bebida refrescante para acompañar sus momentos de convivencia.',
    caracteristicas: 'Tipo lager, en botella.',
    precio: 'L. 50.00',
    destacado: false,
    imagen: GENERATED_IMAGES.modelo,
    imageFit: 'contain',
  },
  {
    id: 8,
    nombre: 'Vodka',
    categoria: 'Vodka',
    descripcion:
      'Bebida alcohólica de sabor neutro, utilizada para preparar diferentes cócteles y combinaciones, ofreciendo variedad en las opciones disponibles para el cliente.',
    caracteristicas: 'Trago servido · Destilado neutro para combinaciones.',
    precio: 'L. 100.00',
    destacado: true,
    imagen: GENERATED_IMAGES.vodka,
    imageFit: 'contain',
  },
  {
    id: 9,
    nombre: "Buchanan's",
    categoria: 'Whisky',
    descripcion:
      'Whisky escocés reconocido por su sabor suave y carácter distintivo, ideal para quienes buscan una bebida de calidad para disfrutar en ocasiones especiales.',
    caracteristicas: 'Trago servido · Whisky escocés.',
    precio: 'L. 100.00',
    destacado: true,
    imagen: GENERATED_IMAGES.buchanans,
    imageFit: 'contain',
  },
  {
    id: 10,
    nombre: 'Tequila 1800',
    categoria: 'Tequilas',
    descripcion:
      'Tequila de origen mexicano elaborado a partir de agave azul, reconocido por su sabor y calidad, ideal para disfrutar en diferentes ocasiones.',
    caracteristicas: 'Trago servido · 100% agave azul.',
    precio: 'L. 100.00',
    destacado: true,
    imagen: GENERATED_IMAGES.tequila1800,
    imageFit: 'contain',
  },
  {
    id: 11,
    nombre: 'Tequila Gran Malo',
    categoria: 'Tequilas',
    descripcion:
      'Bebida alcohólica de sabor distintivo, ideal para quienes buscan una opción diferente para disfrutar en ocasiones especiales o reuniones.',
    caracteristicas: 'Trago servido · Sabores característicos.',
    precio: 'L. 100.00',
    destacado: false,
    imagen: GENERATED_IMAGES.granMalo,
    imageFit: 'contain',
  },
  {
    id: 12,
    nombre: 'Tequila Jarana',
    categoria: 'Tequilas',
    descripcion: 'Marca mexicana de tequila 100 % de agave azul.',
    caracteristicas: 'Trago servido · Elaborado a partir de agave azul.',
    precio: 'L. 100.00',
    destacado: false,
    imagen: GENERATED_IMAGES.jarana,
    imageFit: 'contain',
  },
  {
    id: 13,
    nombre: 'Coca-Cola',
    categoria: 'Refrescos',
    descripcion:
      'Refresco clásico bien frío, ideal para disfrutar solo con hielo o como acompañante para tus tragos y combinaciones.',
    caracteristicas: 'Refresco bien frío.',
    precio: 'L. 30.00',
    destacado: false,
    imagen: GENERATED_IMAGES.cocacola,
    imageFit: 'contain',
  },
  {
    id: 14,
    nombre: 'Fresca',
    categoria: 'Refrescos',
    descripcion:
      'Refresco cítrico de toronja ligero y refrescante, ideal para tomar bien frío o combinar con destilados.',
    caracteristicas: 'Sabor toronja, servido bien frío.',
    precio: 'L. 30.00',
    destacado: false,
    imagen: GENERATED_IMAGES.fresca,
    imageFit: 'contain',
  },
  {
    id: 15,
    nombre: 'Refresco de Uva',
    categoria: 'Refrescos',
    descripcion:
      'Refresco dulce sabor uva bien frío, una opción refrescante para quienes prefieren bebidas sin alcohol.',
    caracteristicas: 'Sabor uva, servido bien frío.',
    precio: 'L. 30.00',
    destacado: false,
    imagen: GENERATED_IMAGES.uva,
    imageFit: 'contain',
  },
  {
    id: 16,
    nombre: 'Canada Dry',
    categoria: 'Refrescos',
    descripcion:
      'Refresco ginger ale de sabor suave y burbujeante, perfecto para disfrutar frío o como mezclador en cócteles.',
    caracteristicas: 'Ginger ale, servido bien frío.',
    precio: 'L. 30.00',
    destacado: false,
    imagen: GENERATED_IMAGES.canadaDry,
    imageFit: 'contain',
  },
];

export const INITIAL_VENUE_CONFIG: VenueConfig = {
  nombre: 'Catrachos Bar',
  slogan:
    'Buena música, el mejor ambiente de fiesta y los mejores precios en Jesús de Otoro.',
  direccion:
    'Una cuadra atrás de la Gasolinera El Valle, Jesús de Otoro, Intibucá.',
  codigoUbicacion: 'F2V7+GV8, RN-22, Jesús de Otoro, Intibucá',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=14.49378,-87.98531',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=14.49378,-87.98531&t=&z=18&ie=UTF8&iwloc=&output=embed',
  whatsapp: '',
  horarios: [
    { id: 'lun-jue', dias: 'Lunes a Jueves', horario: '7:00 PM – 10:00 PM' },
    { id: 'vie', dias: 'Viernes', horario: '7:00 PM – 12:00 AM', destacado: true },
    { id: 'sab', dias: 'Sábados', horario: '7:00 PM – 2:00 AM', destacado: true },
    { id: 'dom', dias: 'Domingos', horario: 'Cerrado' },
  ],
  metodosPago: ['Efectivo en físico', 'Tarjetas de Débito / Crédito'],
};
