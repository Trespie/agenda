# Diagrama de Flujo de Estados del Pedido

A continuación se presenta el diagrama de flujo que modela el ciclo de vida de un pedido dentro del sistema. Se utiliza la sintaxis de Mermaid para representar la máquina de estados.

```mermaid
stateDiagram-v2
    [*] --> Captured: Mesero crea el pedido

    Captured --> Verified: Admin valida el pedido
    Captured --> Cancelled: Admin cancela

    Verified --> Ready_to_Deliver: Admin lo marca como listo
    Verified --> Cancelled: Admin cancela

    Ready_to_Deliver --> Delivered: Mesero confirma con PIN
    Ready_to_Deliver --> Not_Picked_Up: Admin marca como no recogido
    Ready_to_Deliver --> Cancelled: Admin cancela

    Delivered --> [*]
    Cancelled --> [*]
    Not_Picked_Up --> [*]

    %% Renombrando estados para mayor claridad en el diagrama
    state "Listo para Entregar" as Ready_to_Deliver
    state "No Recogido" as Not_Picked_Up
```

## Descripción del Flujo

1.  **Captured (Capturado):**
    *   Es el estado inicial de todo pedido.
    *   Se activa cuando un `Mesero` toma los datos del cliente y crea un nuevo pedido en el sistema.

2.  **Verified (Verificado):**
    *   Un `Administrador` revisa que los detalles del pedido sean correctos y lo valida.
    *   Este paso asegura que solo los pedidos correctos pasen a la fase de preparación/entrega.

3.  **Ready to Deliver (Listo para Entregar):**
    *   Después de la verificación, el `Administrador` mueve el pedido a este estado para indicar que el cliente ya puede pasar a recogerlo.

4.  **Delivered (Entregado):**
    *   El ciclo se completa exitosamente.
    *   El `Mesero` que entrega el pedido introduce el PIN de 4 dígitos proporcionado por el cliente para confirmar la entrega.

5.  **Cancelled (Cancelado):**
    *   Estado terminal para pedidos que no se procesarán.
    *   Un `Administrador` puede cancelar un pedido en casi cualquier etapa previa a la entrega.

6.  **Not Picked Up (No Recogido):**
    *   Estado terminal para pedidos que fueron preparados pero que el cliente nunca pasó a recoger.
    *   Es gestionado por un `Administrador`.
