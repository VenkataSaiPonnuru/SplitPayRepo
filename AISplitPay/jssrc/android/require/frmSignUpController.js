define("userfrmSignUpController", {
    //Type your controller code here 
    onNavigate: function(params) {
        this.view.btnCreateAccount.onClick = this.createAccount;
    },
    createAccount: function() {
        let email = this.view.tbxEmail.text;
        voltmx.print("AISplitPay Log ---------> createAccount() ############# ");
        let splitPayDBObjService = voltmx.sdk.getCurrentInstance().getObjectService("SplitPayStorageObjSvc", {
            access: "online"
        });
        let userRecord = {
            "name": this.view.tbxFullName.text,
            "email": email,
            "password": this.view.tbxPassword.text,
            "phone": this.view.tbxMobileNumber.text,
            "provider": null
        };
        let userObject = new voltmx.sdk.dto.DataObject("Members");
        userObject.setRecord(userRecord);
        let options = {
            "dataObject": userObject
        };
        splitPayDBObjService.create(options, function(response) {
            voltmx.print("User created successfully: " + JSON.stringify(response));
            //alert("User created successfully");
            if (glbFromInvitePage === "true" && !glbIsUserAddedSpace) {
                addMemberToSpaceFromInvitation(email);
            } else {
                let ntf = new voltmx.mvc.Navigation("frmLinkAccount");
                ntf.navigate();
            }
        }, function(error) {
            voltmx.print("User creation failed: " + JSON.stringify(error));
            if (error.opstatus === 20004) alert("This email already exists. Please try with different email.");
            else alert("User creation failed! Please try again later.");
        });
    },
});
define("frmSignUpControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_f9ce9fe8c2404ac8b479de3b05d50eec: function AS_Button_f9ce9fe8c2404ac8b479de3b05d50eec(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmLogin"
        });
        ntf.navigate();
    },
    AS_TextField_f95053f813084f7487828060f0a0074a: function AS_TextField_f95053f813084f7487828060f0a0074a(eventobject, changedtext) {
        var self = this;
        return
    },
    AS_TextField_j4bd97030b9e4a468a4786c086a15bb4: function AS_TextField_j4bd97030b9e4a468a4786c086a15bb4(eventobject, changedtext) {
        var self = this;
        return
    },
    AS_TextField_e858ff5f0f4c41d8ab5ac6eada19c9f7: function AS_TextField_e858ff5f0f4c41d8ab5ac6eada19c9f7(eventobject, changedtext) {
        var self = this;
        return
    },
    AS_TextField_e328306260004cddabab56fe003eedaa: function AS_TextField_e328306260004cddabab56fe003eedaa(eventobject, changedtext) {
        var self = this;
        return
    },
    AS_TextField_gbec210393024c46b6074226dec33ce5: function AS_TextField_gbec210393024c46b6074226dec33ce5(eventobject, changedtext) {
        var self = this;
        return
    }
});
define("frmSignUpController", ["userfrmSignUpController", "frmSignUpControllerActions"], function() {
    var controller = require("userfrmSignUpController");
    var controllerActions = ["frmSignUpControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
