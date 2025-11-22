const fs = require("fs");

function parseCSV(path) {
    const text = fs.readFileSync(path, "utf-8");
    const lines = text.trim().split("\n");

    const headers = lines[0].split(",");
    const rows = lines.slice(1).map(line => {
        const cols = line.split(",");
        const obj = {};
        headers.forEach((h, i) => obj[h] = cols[i]);
        return obj;
    });
    return rows;
}

const registros = parseCSV("/data/data.csv");

const pedidosMap = {};

registros.forEach(r => {
    const id_pedido = r.id_pedido;

    if (!pedidosMap[id_pedido]) {
        pedidosMap[id_pedido] = {
            fecha: r.fecha_pedido,
            cliente: {
                id: parseInt(r.id_cliente),
                nombre: r.nombre_cliente,
                ciudad: r.ciudad_cliente
            },
            productos: []
        };
    }

    pedidosMap[id_pedido].productos.push({
        id: parseInt(r.id_producto),
        nombre: r.nombre_producto,
        precio: parseFloat(r.precio_unitario),
        cantidad: parseInt(r.cantidad)
    });
});

const documentos = Object.values(pedidosMap);

db = db.getSiblingDB("pedidosdb");
db.pedidos.insertMany(documentos);

print(`Insertados ${documentos.length} documentos en pedidosdb.pedidos`);
