document.addEventListener("DOMContentLoaded", () => {
  const $ = go.GraphObject.make;

  const diagram = $(go.Diagram, "diagram-container", {
    layout: $(go.TreeLayout, {
      angle: 90,
      nodeSpacing: 50,
      layerSpacing: 80
    }),
    "undoManager.isEnabled": true
  });


  diagram.nodeTemplate =
    $(go.Node, "Auto",
      {
        toolTip:
          $(go.Adornment, "Auto",
            $(go.Shape, { fill: "#2D2D2D" }),
            $(go.TextBlock,
              { margin: 5, stroke: "white" },
              new go.Binding("text", "tooltip")
            )
          )
      },
      $(go.Shape, "RoundedRectangle",
        {
          strokeWidth: 2,
          stroke: null,
          portId: ""
        },
        new go.Binding("fill", "color")
      ),
      $(go.TextBlock,
        {
          margin: 10,
          stroke: "#ffffff",
          font: "16px sans-serif",
          wrap: go.TextBlock.WrapFit,
          textAlign: "center"
        },
        new go.Binding("text", "text")
      )
    );


  diagram.linkTemplate =
    $(go.Link,
      {
        routing: go.Link.Orthogonal,
        corner: 10
      },
      $(go.Shape, { strokeWidth: 2, stroke: "#777" }),
      $(go.Shape, { toArrow: "Standard", fill: "#777", stroke: null })
    );

  const userMentalModel = {
    nodes: [
      { key: "login", text: "Abrir la App", color: "#4CAF50", tooltip: "El usuario solo piensa en 'abrir y entrar'." },
      { key: "transfer", text: "Transferir Dinero", color: "#4CAF50", tooltip: "Un solo paso para la acción." },
      { key: "check", text: "Ver mi Saldo", color: "#4CAF50", tooltip: "Un paso directo, sin sub-niveles." },
      { key: "pay_bill", text: "Pagar Factura", color: "#4CAF50", tooltip: "No percibe la complejidad detrás del pago." },
      { key: "logout", text: "Cerrar Sesión", color: "#4CAF50", tooltip: "Un simple botón para salir." }
    ],
    links: [
      { from: "login", to: "transfer" },
      { from: "login", to: "check" },
      { from: "login", to: "pay_bill" },
      { from: "transfer", to: "logout" },
      { from: "check", to: "logout" },
      { from: "pay_bill", to: "logout" }
    ]
  };


  const systemConceptualModel = {
    nodes: [
      { key: "login", text: "Inicio de Sesión", color: "#F44336", tooltip: "Verificación de credenciales en el servidor." },
      { key: "two_factor_auth", text: "Autenticación de 2 Factores (2FA)", color: "#F44336", tooltip: "El sistema pide un código enviado al teléfono o correo." },
      { key: "dashboard", text: "Cargar el Dashboard", color: "#F44336", tooltip: "El sistema recupera múltiples datos: saldo, transacciones, etc." },
      { key: "select_action", text: "Seleccionar Acción (Transferir/Pagar)", color: "#F44336", tooltip: "El usuario elige la tarea." },
      { key: "transfer_form", text: "Formulario de Transferencia", color: "#F44336", tooltip: "Se valida el formato de los datos ingresados." },
      { key: "verify_balance", text: "Verificar Saldo en Backend", color: "#F44336", tooltip: "El sistema comprueba si hay fondos suficientes." },
      { key: "validate_recipient", text: "Validar Destinatario", color: "#F44336", tooltip: "El sistema valida que la cuenta de destino es válida." },
      { key: "execute_transfer", text: "Ejecutar Transacción", color: "#F44336", tooltip: "Se realiza la operación atómica en la base de datos." },
      { key: "generate_receipt", text: "Generar Recibo y Notificación", color: "#F44336", tooltip: "El sistema crea un registro y notifica al usuario." },
      { key: "logout", text: "Proceso de Cierre de Sesión", color: "#F44336", tooltip: "El sistema invalida el token de sesión." }
    ],
    links: [
      { from: "login", to: "two_factor_auth" },
      { from: "two_factor_auth", to: "dashboard" },
      { from: "dashboard", to: "select_action" },
      { from: "select_action", to: "transfer_form" },
      { from: "select_action", to: "generate_receipt" },
      { from: "transfer_form", to: "verify_balance" },
      { from: "verify_balance", to: "validate_recipient" },
      { from: "validate_recipient", to: "execute_transfer" },
      { from: "execute_transfer", to: "generate_receipt" },
      { from: "generate_receipt", to: "logout" },
      { from: "dashboard", to: "logout" }
    ]
  };

  let isUserView = true;
  const toggleButton = document.getElementById("toggleButton");

  const updateDiagram = () => {
    diagram.model = new go.GraphLinksModel(
      isUserView ? userMentalModel.nodes : systemConceptualModel.nodes,
      isUserView ? userMentalModel.links : systemConceptualModel.links
    );

    diagram.zoomToFit();
  };


  updateDiagram();


  toggleButton.addEventListener("click", () => {
    isUserView = !isUserView;
    updateDiagram();

    toggleButton.textContent = isUserView
      ? "Ver Modelo Conceptual del Sistema"
      : "Ver Modelo Mental del Usuario";
  });
});