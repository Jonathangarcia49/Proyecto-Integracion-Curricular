require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/transpartes';

const seed = async () => {
  try {
    // 🔌 Conexión directa sin archivo externo
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Conectado a MongoDB');

    // Limpiar colecciones
    await User.deleteMany({});
    await Product.deleteMany({});

    // Crear usuarios
    const salt = await bcrypt.genSalt(10);
    const adminPass = await bcrypt.hash('admin123', salt);
    const clientPass = await bcrypt.hash('cliente123', salt);

    await User.create([
      { name: 'Admin', email: 'admin@transpartes.local', password: adminPass, role: 'admin' },
      { name: 'Cliente', email: 'cliente@transpartes.local', password: clientPass, role: 'client' },
    ]);

    //  Crear productos (repuestos)
    const products = [
      {
        nombre: 'Filtro de aceite - Marca A',
        marca: 'Marca A',
        descripcion: 'Filtro universal compatible con varios modelos.',
        precio: 12.5,
        stock: 50,
        categoria: 'Filtros',
        imagen: 'https://autopartsapi.s3.amazonaws.com/img/oil-filter.jpg',
      },
      {
        nombre: 'Batería 12V - 60Ah',
        marca: 'Marca B',
        descripcion: 'Batería de larga duración y alto rendimiento.',
        precio: 85.0,
        stock: 20,
        categoria: 'Baterías',
        imagen: 'https://autopartsapi.s3.amazonaws.com/img/battery-bosch.jpg',
      },
      {
        nombre: 'Llanta 205/55 R16',
        marca: 'Marca C',
        descripcion: 'Llanta para sedán con excelente agarre.',
        precio: 60.0,
        stock: 30,
        categoria: 'Llantas',
        imagen: 'https://autopartsapi.s3.amazonaws.com/img/tire.jpg',
      },
    ];

    await Product.insertMany(products);

    console.log(`
✅ Seed completado correctamente.
👤 Usuarios creados:
- admin@transpartes.local / admin123
- cliente@transpartes.local / cliente123
🧩 Productos insertados: ${products.length}
`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error al ejecutar seed:', error);
    process.exit(1);
  }
};

seed();

