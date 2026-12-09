/*global QUnit*/

sap.ui.define([
	"app/miningproject/controller/ClientView.controller"
], function (Controller) {
	"use strict";

	QUnit.module("ClientView Controller");

	QUnit.test("I should test the ClientView controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
