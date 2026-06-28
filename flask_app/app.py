import os
import time

from flask import Flask, jsonify
from flask_cors import CORS
import mysql.connector


app = Flask(__name__)
CORS(app)


def conectar_db():
    return mysql.connector.connect(
        host=os.environ.get("DB_HOST", "db"),
        user=os.environ.get("DB_USER", "root"),
        password=os.environ.get("DB_PASSWORD", "root"),
        database=os.environ.get("DB_NAME", "ecuador"),
    )


def esperar_db():
    for _ in range(30):
        try:
            conexion = conectar_db()
            conexion.close()
            return
        except mysql.connector.Error:
            time.sleep(2)


@app.route("/")
def inicio():
    return jsonify({
        "mensaje": "API Flask funcionando",
        "servidor": os.environ.get("SERVER_NAME", "Servidor Flask"),
    })


@app.route("/api/provincias")
def listar_provincias():
    conexion = conectar_db()
    cursor = conexion.cursor(dictionary=True)
    cursor.execute(
        """
        SELECT id, nombre, capital, area_km2, poblacion, latitud, longitud
        FROM provincias
        ORDER BY nombre
        """
    )
    provincias = cursor.fetchall()
    cursor.close()
    conexion.close()

    return jsonify({
        "servidor": os.environ.get("SERVER_NAME", "Servidor Flask"),
        "provincias": provincias,
    })


if __name__ == "__main__":
    esperar_db()
    app.run(host="0.0.0.0", port=5000)
