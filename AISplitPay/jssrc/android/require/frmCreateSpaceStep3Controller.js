define("userfrmCreateSpaceStep3Controller", {
    createSpace: function() {
        voltmx.print("AISplitPay Log ---------> createAccount() ############# ");
        voltmx.application.showLoadingScreen(null, "Please wait...", constants.LOADING_SCREEN_POSITION_ONLY_CENTER, true, true, {});
        let splitPayDBObjService = voltmx.sdk.getCurrentInstance().getObjectService("SplitPayStorageObjSvc", {
            access: "online"
        });
        let spaceRecord = {
            "space_id": gblSpaceObject.spaceId,
            "name": gblSpaceObject.spaceName,
            "spaceIcon": gblSpaceObject.spaceIcon,
            "created_by_email": gblSpaceObject.spaceCreatedBy,
            "description": gblSpaceObject.spaceName,
            "membersList": gblSpaceObject.memebersList,
            "rule": gblSpaceObject.rule
        };
        let spacesobject = new voltmx.sdk.dto.DataObject("Spaces");
        spacesobject.setRecord(spaceRecord);
        let options = {
            "dataObject": spacesobject
        };
        splitPayDBObjService.create(options, function(response) {
            voltmx.print("User created successfully: " + JSON.stringify(response));
            alert("Success! Your new Space and virtual card are ready. Tap to view the details.");
            let ntf = new voltmx.mvc.Navigation("frmDashboard");
            ntf.navigate();
            voltmx.application.dismissLoadingScreen();
        }, function(error) {
            voltmx.print("Space creation failed: " + JSON.stringify(error));
            alert("Space creation failed ! Please try again later.");
            voltmx.application.dismissLoadingScreen();
        });
    }
});
define("frmCreateSpaceStep3ControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_i79fe08a04d2405f81afb8b7f30e31d7: function AS_Button_i79fe08a04d2405f81afb8b7f30e31d7(eventobject) {
        var self = this;
        gblSpaceObject.rule = "Split Equally";
        self.createSpace.call(this);
    },
    AS_Button_adf97243dfd846b08c6cc06fa3789231: function AS_Button_adf97243dfd846b08c6cc06fa3789231(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmDashboard"
        });
        ntf.navigate();
    }
});
define("frmCreateSpaceStep3Controller", ["userfrmCreateSpaceStep3Controller", "frmCreateSpaceStep3ControllerActions"], function() {
    var controller = require("userfrmCreateSpaceStep3Controller");
    var controllerActions = ["frmCreateSpaceStep3ControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
