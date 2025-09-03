sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/UIComponent"
], function (Controller, UIComponent) {
  "use strict";

  return Controller.extend("converted.feedbackview.controller.App", {
    /**
     * Called when the app controller is initialized.
     */
    onInit: function () {
      // Log initialization message
      console.log("App controller initialized");

      // Get the router instance
      var oRouter = UIComponent.getRouterFor(this);

      // Check if the router is available
      if (oRouter) {
        // Log router initialization
        console.log("Router found, initializing navigation");

        // Attach error handling for routing
        oRouter.attachBypassed(function (oEvent) {
          console.log("Route bypassed:", oEvent.getParameter("hash"));
        });

        // Navigate to main view if no hash is set
        if (!window.location.hash || window.location.hash === "#") {
          // Log navigation event
          console.log("No hash found, navigating to main route");

          // Navigate to the main route after a short delay
          setTimeout(function () {
            oRouter.navTo("main");
          }, 100);
        }
      } else {
        // Log error if router is not found
        console.error("Router not found in App controller");
      }
    }
  });
});
