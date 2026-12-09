sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
    
], (Controller,JSONModel,Filter,FilterOperator) => {
    "use strict";

    return Controller.extend("app.miningproject.controller.ClientView", {
        onInit:function() {
            // var oModel=new JSONModel();
            // oModel.loadData("/model/miningdata.json")
            // this.getView().setModel(oModel,"MiningModel"); 
                   
              
        },
        onDetailView:function(){

            let oRouter=this.getOwnerComponent().getRouter()
            oRouter.navTo("RouteDetailView")
        },

        onItemSelect:function(oEvent){
            var oList=oEvent.getParameter("listItem");
             oList.oBindingContexts.MiningModel.sPath
            let sPath=oList.getBindingContextPath()
            let aItems=sPath.split("/")
            let id=aItems[aItems.length-1]
            let oRouter=this.getOwnerComponent().getRouter()
            oRouter.navTo("RouteDetailView",{
                 index:id
         })
        },
        onSeach:function(oEvent){
            var searchString=oEvent.getParameter("query")|| oEvent.getParameter("newValue");
            var oName=new Filter("name",FilterOperator.Contains,searchString );
          
            var aFilter=[oName];
            var mainFilter=new Filter({
                filters:aFilter,
                and:false
            });
            var oList=this.getView().byId("idListCtrl");
            var oBiniding=oList.getBinding("items");
            oBiniding.filter(mainFilter);
        },
    });
});