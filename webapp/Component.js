sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/Device"
], function (UIComponent, Device) {
  "use strict";

  return UIComponent.extend("converted.feedbackview.Component", {
    metadata: {
      manifest: "json"
    },

    /**
     * Initialization of the component
     * @returns {sap.ui.core.UIComponent} the UI component
     */
    init: function () {
      // Call the base component's init function
      UIComponent.prototype.init.apply(this, arguments);

      // Set the device model
      this.setModel(new sap.ui.model.json.JSONModel(Device), "device");

      // Enable routing
      this.getRouter().initialize();
    }
  });
});
