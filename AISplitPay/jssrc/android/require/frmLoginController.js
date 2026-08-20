define("userfrmLoginController", {
    //Type your controller code here 
    onNavigate: function(params) {
        this.view.btnLogin.onClick = this.validateLogin;
        this.view.flxGoogle.onClick = this.connectGoogle;
    },
    validateLogin: function() {
        voltmx.print("AISplitPay Log ---------> validateLogin() ############# ");
        voltmx.application.showLoadingScreen(null, "Please wait...", constants.LOADING_SCREEN_POSITION_ONLY_CENTER, true, true, {});
        let username = this.view.tbxUsername.text;
        let password = this.view.tbxPassword.text;
        voltmx.print("AISplitPay Log ---------> username ############# " + username);
        voltmx.print("AISplitPay Log -----------> password ############# " + password);
        let splitPayDBObjService = voltmx.sdk.getCurrentInstance().getObjectService("SplitPayStorageObjSvc", {
            access: "online"
        });
        let dataObject = new voltmx.sdk.dto.DataObject("Members");
        dataObject.odataUrl = "$filter=(SoftDeleteFlag ne true or SoftDeleteFlag eq null) and email eq '" + username + "' and password eq '" + password + "'";
        let options = {
            dataObject: dataObject
        };
        splitPayDBObjService.fetch(options, function(response) {
            voltmx.print("GET Success: " + JSON.stringify(response));
            let users = response.records;
            if (users && users.length > 0) {
                let name = users[0].name;
                let email = users[0].email;
                voltmx.print("AISplitPay Log ---------> Login is success ############# ");
                gblLoggedInEmail = email;
                gblUserFullName = name;
                if (glbFromInvitePage === "true" && !glbIsUserAddedSpace) {
                    addMemberToSpaceFromInvitation(email);
                } else {
                    let ntf = new voltmx.mvc.Navigation("frmDashboard");
                    ntf.navigate();
                }
                //               navigateToDashboard();
            } else {
                alert("Login Failed! Please enter valid credentials.");
                voltmx.application.dismissLoadingScreen();
            }
            //       		voltmx.application.dismissLoadingScreen();
        }, function(error) {
            voltmx.print("GET Failed: " + JSON.stringify(error));
            alert("Login Failed! Please enter valid credentials.");
            voltmx.application.dismissLoadingScreen();
        });
    },
    navigateToDashboard: function() {
        voltmx.print("AISplitPay Log ---------> navigateToDashboard() ############# ");
        let splitPayDBObjService = voltmx.sdk.getCurrentInstance().getObjectService("SplitPayStorageObjSvc", {
            access: "online"
        });
        let spacesObject = new voltmx.sdk.dto.DataObject("Spaces");
        spacesObject.odataUrl = `$filter=substringof('${encodeURIComponent(gblLoggedInEmail)}', membersList)`;
        let options = {
            dataObject: spacesObject
        };
        splitPayDBObjService.fetch(options, function(response) {
            voltmx.print("GET Success: " + JSON.stringify(response));
            let spaces = response.records;
            let spacesData = [];
            if (spaces && spaces.length > 0) {
                for (let index = 0; index < spaces.length; index++) {
                    spacesData.push({
                        "spaceId": spaces[index].space_id,
                        "imgSettings": {
                            "src": "welcome_icon2.png"
                        },
                        "lblMembers": {
                            "text": spaces[index].membersList.split(",").length + " members"
                        },
                        "lblSpaceName": {
                            "text": spaces[index].name
                        }
                    });
                } //for
            }
            let ntf = new voltmx.mvc.Navigation("frmDashboard");
            ntf.navigate({
                "spacesData": spacesData
            });
            voltmx.application.dismissLoadingScreen();
        }, function(error) {
            voltmx.print("GET Failed: " + JSON.stringify(error));
            voltmx.application.dismissLoadingScreen();
        });
    },
    connectGoogle: function() {
        voltmx.application.showLoadingScreen(null, "Please wait...", constants.LOADING_SCREEN_POSITION_ONLY_CENTER, true, true, {});
        voltmx.print("AISplitPay Log ---------> connectGoogle() ############# ");
        let options = {};
        //     //#ifdef iphone
        //     options.success_url =  encodeURIComponent("aisplitpay://");
        //     //#endif
        //     //#ifdef android
        //     options.success_url = encodeURIComponent("intent://com.hcl.AISplitPay/#Intent;scheme=aisplitpay;package=com.hcl.AISplitPay;end");
        //     //#endif
        options.success_url = encodeURIComponent("intent://com.hcl.AISplitPay/#Intent;scheme=aisplitpay;package=com.hcl.AISplitPay;end");
        options.UseDeviceBrowser = true;
        let authClient = voltmx.sdk.getCurrentInstance().getIdentityService("SplitPayGoogleIdentity");
        authClient.login(options, function(response) {
            authClient.getProfile(true, function(res) {
                voltmx.print("User profile is: " + JSON.stringify(res));
                verifyUserAlreadyExists(res.profile_attributes.email, res.profile_attributes.display_name);
            }, function(err) {
                voltmx.print("Failed to fetch profile: " + JSON.stringify(err));
                alert("Failed to fetch google profile");
            });
        }, function(error) {
            voltmx.application.dismissLoadingScreen();
            voltmx.print("GET Failed: " + JSON.stringify(error));
            alert("Login Failed! Please enter valid credentials.");
        });
    },
});
define("frmLoginControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_hc1689fd87284cec818444aca38c828f: function AS_Button_hc1689fd87284cec818444aca38c828f(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmSignUp"
        });
        ntf.navigate();
    },
    AS_FlexContainer_ga1ff6ea66284ddd8ae66abafea8277f: function AS_FlexContainer_ga1ff6ea66284ddd8ae66abafea8277f(eventobject) {
        var self = this;
        this.rememberMe();
    }
});
define("frmLoginController", ["userfrmLoginController", "frmLoginControllerActions"], function() {
    var controller = require("userfrmLoginController");
    var controllerActions = ["frmLoginControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
