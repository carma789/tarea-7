export default class Producto {
    constructor(id, nombre, descripcion, precio, disponible, observaciones) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = precio;
        this.disponible = disponible;
        this.observaciones = observaciones;
    }
}