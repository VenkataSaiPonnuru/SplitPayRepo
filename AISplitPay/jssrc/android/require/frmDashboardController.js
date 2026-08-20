define("userfrmDashboardController", {
    //Type your controller code here 
    onNavigate: function(params) {
        let viewObj = this.view;
        this.view.preShow = this.onPreShow(viewObj);
        this.view.segSpaces.onRowClick = function() {
            gblSelectedSpaceObject = viewObj.segSpaces.selectedRowItems[0];
            var ntf = new voltmx.mvc.Navigation("frmSpaceDetails");
            ntf.navigate();
        }
        this.view.postShow = this.onPostShow;
    },
    onPostShow: function() {
        glbInviteSpaceID = "";
        glbFromInvitePage = "";
        glbIsUserAddedSpace = false;
    },
    onPreShow: function(viewObj) {
        voltmx.print("AISplitPay Log ---------> onPreShow() ############# ");
        let splitPayDBObjService = voltmx.sdk.getCurrentInstance().getObjectService("SplitPayStorageObjSvc", {
            access: "online"
        });
        let spacesObject = new voltmx.sdk.dto.DataObject("Spaces");
        //     spacesObject.odataUrl = `$filter=substringof('${encodeURIComponent(gblLoggedInEmail)}', membersList)`;
        spacesObject.odataUrl = "$filter=SoftDeleteFlag ne true or SoftDeleteFlag eq null";
        var options = {
            dataObject: spacesObject
        };
        splitPayDBObjService.fetch(options, function(response) {
            voltmx.print("GET Success: " + JSON.stringify(response));
            let spaces = response.records;
            let spacesData = [];
            if (spaces && spaces.length > 0) {
                for (let space of spaces) {
                    if (space.membersList.includes(gblLoggedInEmail)) {
                        spacesData.push({
                            "spaceId": space.space_id,
                            "rule": space.rule,
                            "created_by_email": space.created_by_email,
                            "membersList": space.membersList,
                            "imgSettings": {
                                "src": (space.spaceIcon === null || space.spaceIcon === undefined || space.spaceIcon === "") ? "team.png" : space.spaceIcon
                            },
                            "lblMembers": {
                                "text": space.membersList.split(",").length + " members"
                            },
                            "lblSpaceName": {
                                "text": space.name
                            }
                        });
                    }
                } //for
                viewObj.segSpaces.widgetDataMap = {
                    "spaceId": "spaceId",
                    "created_by_email": "created_by_email",
                    "membersList": "membersList",
                    "rule": "rule",
                    "imgSettings": "imgSettings",
                    "lblMembers": "lblMembers",
                    "lblSpaceName": "lblSpaceName"
                };
                viewObj.segSpaces.removeAll();
                if (spacesData.length > 0) {
                    viewObj.segSpaces.setData(spacesData);
                    viewObj.segSpaces.setVisibility(true);
                    viewObj.flxNoSpaces.setVisibility(false);
                } else {
                    viewObj.segSpaces.setVisibility(false);
                    viewObj.flxNoSpaces.setVisibility(true);
                }
            } else {
                viewObj.segSpaces.setVisibility(false);
                viewObj.flxNoSpaces.setVisibility(true);
            }
            voltmx.application.dismissLoadingScreen();
        }, function(error) {
            voltmx.print("GET Failed: " + JSON.stringify(error));
            viewObj.segSpaces.setVisibility(false);
            viewObj.flxNoSpaces.setVisibility(true);
            voltmx.application.dismissLoadingScreen();
        });
        /*
        let spacesData = [];
        this.view.lblWelcomeMessage.text = "Welcome " + gblUserFullName;
        if(params !== null && params.spacesData){
          spacesData = params.spacesData
        }

        if (spacesData && spacesData.length > 0) {
          this.view.segSpaces.widgetDataMap = {
            "spaceId" : "spaceId",
            "imgSettings" : "imgSettings",
            "lblMembers" : "lblMembers",
            "lblSpaceName" : "lblSpaceName"
          };
          this.view.segSpaces.removeAll();
          this.view.segSpaces.setData(spacesData);
          this.view.segSpaces.setVisibility(true);
          this.view.flxNoSpaces.isVisible = false;          
        } else {//No Spaces
          this.view.segSpaces.setVisibility(false);
          this.view.flxNoSpaces.isVisible = true;
        }
        */
    },
});
define("frmDashboardControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_f79300b45a384f3a8d70a40073594888: function AS_Button_f79300b45a384f3a8d70a40073594888(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmCreateSpaceStep1"
        });
        ntf.navigate();
    },
    AS_Button_b0628eac562c447b97bca1d8a858ceb9: function AS_Button_b0628eac562c447b97bca1d8a858ceb9(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmCreateSpaceStep1"
        });
        ntf.navigate();
    }
});
define("frmDashboardController", ["userfrmDashboardController", "frmDashboardControllerActions"], function() {
    var controller = require("userfrmDashboardController");
    var controllerActions = ["frmDashboardControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
