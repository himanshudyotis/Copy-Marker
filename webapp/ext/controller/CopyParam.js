sap.ui.define([
    "sap/ui/core/mvc/ControllerExtension",
    "sap/ui/core/Fragment"
], function (ControllerExtension, Fragment) {
    "use strict";

    return ControllerExtension.extend("zcopymarker.zcopymarker.ext.controller.CopyParam", {
        override: {
            onInit: function () {
                this._oCopyDialog = null;
            }
        },

        onCopyAction: function (oEvent) {
            const oView = this.getView();

            if (!this._oCopyDialog) {
                Fragment.load({
                    id: oView.getId(),
                    name: "your.app.namespace.ext.fragment.CopyDialog",
                    controller: this
                }).then((oDialog) => {
                    this._oCopyDialog = oDialog;
                    oView.addDependent(oDialog);
                    oDialog.open();
                });
            } else {
                this._oCopyDialog.open();
            }
        },

        onCopyConfirm: function () {
            const oView = this.getView();

            const bFabricWidth   = Fragment.byId(oView.getId(), "cbFabricWidth").getSelected();
            const bMarkerDetails = Fragment.byId(oView.getId(), "cbMarkerDetails").getSelected();
            const bFabricAverage = Fragment.byId(oView.getId(), "cbFabricAverage").getSelected();

            const oModel   = oView.getModel();
            const oContext = oView.getBindingContext();

            oModel.bindContext("Copy(...)", oContext, {
                $$inheritExpandSelect: true
            }).setParameter("FabricWidth",   bFabricWidth   ? "X" : " ")
              .setParameter("MarkerDetails", bMarkerDetails ? "X" : " ")
              .setParameter("FabricAverage", bFabricAverage ? "X" : " ")
              .execute()
              .then(() => {
                  sap.m.MessageToast.show("Copied Successfully!");
                  oModel.refresh();
              })
              .catch((oError) => {
                  sap.m.MessageBox.error("Copy Failed: " + oError.message);
              });

            this._oCopyDialog.close();
        },

        onCopyCancel: function () {
            this._oCopyDialog.close();
        }
    });
});