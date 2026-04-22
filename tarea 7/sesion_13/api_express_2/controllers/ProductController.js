import ProductService from "../services/ProductService.js";

export default class ProductController {
    constructor() {
        this.productService = new ProductService
    }

    //Envia todos los registros
    index (req, res) {
        const productos = this.productService.listarproductos(); 
        res.json(productos)
    }

    //Metodo para mostrar registros por id
    show (req, res) {
        const {id} = req.params;
        const productoEncontrado = this.productService.buscarPorId(id);

        //Validacion
        if (productoEncontrado) {
            return res.status(404).json({
                Error: "Producto no encontrado"
            })
        }
    res.json(productoEncontrado)
    }

   create(req, res) {
    const { nombre, descripcion, precio, disponible, observaciones } = req.body;

    // Validación de nombre
    if (!nombre || nombre.trim() === "") {
        return res.status(401).json({ error: "Nombre inválido" });
    }

    // Validación de descripción
    if (!descripcion || descripcion.trim() === "" || descripcion.length > 125) {
        return res.status(401).json({ error: "Descripción inválida (máx. 125 caracteres)" });
    }

    // Validación de precio
    if (isNaN(precio) || precio <= 0) {
        return res.status(401).json({ error: "Precio inválido (debe ser numérico y mayor a 0)" });
    }

    // Validación de disponible (booleano)
    if (typeof disponible !== "boolean") {
        return res.status(401).json({ error: "Disponible inválido (debe ser true o false)" });
    }

    // Validación de observaciones
    if (observaciones && observaciones.length > 256) {
        return res.status(401).json({ error: "Observaciones inválidas (máx. 256 caracteres)" });
    }

    // Creación del registro
    const nuevoProducto = this.productService.agregarProducto(
        nombre,
        descripcion,
        precio,
        disponible,
        observaciones
    );

    res.status(201).json(nuevoProducto);
}

}