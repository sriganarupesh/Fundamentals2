/*global QUnit*/

sap.ui.define([
	"fundamentals/controller/Fundamentals.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Fundamentals Controller");

	QUnit.test("I should test the Fundamentals controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
