# Kitchen Service

## ¿Por qué se eligió TypeORM?

### ✔ Cercano al enfoque Domain-Driven Design  
TypeORM usa decoradores, entidades reales y clases puras.  
Esto lo hace ideal para servicios donde las entidades representan procesos del mundo real:

- órdenes de cocina  
- pasos de preparación  
- chefs asignados  
- estados de workflow  

### ✔ Perfecto para un microservicio orientado al dominio  
El Kitchen Service está centrado en reglas de negocio claras (preparación, estatus, secuencias), por lo que usar un ORM basado en entidades facilita:

- modelar procesos  
- encapsular comportamiento en clases  
- manejar agregados naturales (KitchenOrder)

### ✔ Excelente integración con NestJS (si se deseara)  
Muchas empresas usan Nest + TypeORM en áreas de negocio críticas.  
Este microservicio demuestra compatibilidad con esa arquitectura.

### ✔ Manejo elegante de relaciones (OneToMany / ManyToOne)
Los pasos de preparación de cocina encajan perfectamente con el modelo mental de entidades de TypeORM.

---

## ¿Por qué no se usó DDD completo aquí?

Aunque TypeORM es cómodo para DDD, el proyecto tiene restricciones de:

- tiempo  
- alcance  
- simplicidad requerida en prueba técnica  

Sí se aplican conceptos DDD-lite:

- entidades claras  
- domain-like entities  
- outbox pattern (eventos de dominio hacia RabbitMQ)  
- modelo centrado en procesos del negocio  

---

**NOTA**: DDD es caro, requiere tiempo, equipo, y una fase de descubrimiento profunda (ubiquitous language, bounded contexts, CQRS, aggregates, domain events).

## Arquitectura
``` typescript
/app
    /config                 // Configuración general
    /domain                 // Dominio del negocio creado con modelos de sequelize
        /enums
        /interfaces
        /entities
    /infrastructure         // Capa de servicios externos
        /orm
            /typeorm
    /interface_adapters     // Capa de peticiones
        /controllers
        /routers
        /schemas            // Validación en runtime con Zod
    /utils                  // Utilidades
```
