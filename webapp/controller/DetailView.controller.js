sap.ui.define([
    "./BaseController",
   
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
  
     
  ], (BaseController,Filter,FilterOperator) => {
    "use strict";
  
    return BaseController.extend("app.miningproject.controller.DetailView", {
        onInit() {
            
            let oRouter=this.getOwnerComponent().getRouter()
            oRouter.attachRoutePatternMatched(this.onRouteMatched,this)
  
        
        },
        onRouteMatched:function(oEvent){
            console.log(oEvent)
            let index=oEvent.getParameter("arguments").index
            let sPath="MiningModel>/locations/"+index
            let oView=this.getView()
            oView.bindElement(sPath)
            let oModel=this.getModel("MiningModel")
            let searchString=oModel.getProperty("/locations/"+index+"/name")
            let filterName=new sap.ui.model.Filter("name",
                              sap.ui.model.FilterOperator.EQ,
                               searchString
           )
            let aFilter=[filterName]
            let oTable=this.getView().byId("idMiningTab")
            let bindingInfo=oTable.getBinding("items")
            bindingInfo.filter([filterName]);

        },
        onFilter:function(){

            let aFilter=[]
            let sid=this.getView().byId("idInptlocation").getValue()
           // let sdig=this.getView().byId("idInptdepth").getValue()
            if(sid){
                let filterid=new Filter("location_id",FilterOperator.Contains,sid)
                aFilter.push(filterid)
            }
            // if(sdig){
            //     let filterdig=new Filter("depth",FilterOperator.Contains,sdig)
            //     aFilter.push(filterdig)
            // }
            let oTable=this.getView().byId("idMTab")
                 let bindingInfo=oTable.getBinding("items")
                 bindingInfo.filter(aFilter);
            
        }
    });
  });