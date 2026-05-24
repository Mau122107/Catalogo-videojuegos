const juegos = [

    { imagen: "juegos/minecraft.jpg", nombre: "Minecraft", precio: "$500" },
    { imagen: "juegos/gta6.jpg", nombre: "GTA 6", precio: "$869" },
    { imagen: "juegos/red dead 2.jpg", nombre: "Red Dead Redemption 2", precio: "$869" },
    { imagen: "juegos/elden ring.jpg", nombre: "Elden Ring", precio: "$869" },
    { imagen: "juegos/hogwarts.jpg", nombre: "Hogwarts Legacy", precio: "$869" },
    { imagen: "juegos/forza5.jpg", nombre: "Forza Horizon 5", precio: "$869" },
    { imagen: "juegos/ciberpunk.jpg", nombre: "Cyberpunk 2077", precio: "$869" },

    { imagen: "juegos/tlou.jpg", nombre: "The Last of Us", precio: "$869" },
    { imagen: "juegos/rust.jpg", nombre: "Rust", precio: "$869" },
    { imagen: "juegos/terraria.jpg", nombre: "Terraria", precio: "$869" },
    { imagen: "juegos/hollow.jpg", nombre: "Hollow Knight", precio: "$869" },

    { imagen: "juegos/Stray1A.jpg", nombre: "Stray", precio: "$869" },

    { imagen: "juegos/dbdl.jpg", nombre: "Dead by Daylight", precio: "$869" },
    { imagen: "juegos/black ops 2.jpg", nombre: "Black Ops 2", precio: "$869" },
    { imagen: "juegos/dying light.jpg", nombre: "Dying Light", precio: "$869" },
    { imagen: "juegos/left 4 dead 2.jpg", nombre: "Left 4 Dead 2", precio: "$869" },

    { imagen: "juegos/kratos.jpg", nombre: "God of War", precio: "$869" },
    { imagen: "juegos/ghost.jpg", nombre: "Ghost", precio: "$869" },

    { imagen: "juegos/proyect zombiod.jpg", nombre: "Project Zomboid", precio: "$869" },
    { imagen: "juegos/silksong.jpg", nombre: "Silksong", precio: "$869" },

    { imagen: "juegos/devour.jpg", nombre: "Devour", precio: "$869" },
    { imagen: "juegos/firewatch.jpg", nombre: "Firewatch", precio: "$869" }

];

const contenedor = document.querySelector(".product-destacados");

juegos.forEach(juego => {
    contenedor.innerHTML += `
        <div class="product-2">
            <img src="${juego.imagen}" alt="${juego.nombre}">
            <div class="product-txt">
                <h3>${juego.nombre}</h3>
                <div class="price">
                    <p>${juego.precio}</p>
                    <a href="#" class="btn-2">Agregar</a>
                </div>
            </div>
        </div>
    `;
});