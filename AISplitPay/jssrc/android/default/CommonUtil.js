//Type your code here
/*
var CommonUtil = {
  handleDeeplinkCallback: function(params){
  voltmx.print("AISplitPay Log ---------> handleDeeplinkCallback() ############# " + JSON.stringify(params));
    return frmDashboard;
  },

}*/
function appserviceHandler(params) {
    voltmx.print("AISplitPay Log ---------> appserviceHandler() ############# " + JSON.stringify(params));
    if (params === null || params === undefined || params.launchmode !== 3) return "frmWelcome";
    if (params.launchmode === 3) {
        let fromInvitePage = params.launchparams.fromInvitePage;
        if (fromInvitePage !== null && fromInvitePage !== undefined) {
            glbInviteSpaceID = params.launchparams.spaceId;
            glbFromInvitePage = fromInvitePage;
            return "frmAcceptInvitation";
        } else {
            voltmx.print("AISplitPay Log ---------> launchmode is 3 ############# ");
            handleDeeplinkCallback(params);
            return "frmLogin";
        }
    }
}

function navigateToDashboard() {
    voltmx.application.showLoadingScreen(null, "Please wait...", constants.LOADING_SCREEN_POSITION_ONLY_CENTER, true, true, {});
    let splitPayDBObjService = voltmx.sdk.getCurrentInstance().getObjectService("SplitPayStorageObjSvc", {
        access: "online"
    });
    let spacesObject = new voltmx.sdk.dto.DataObject("Spaces");
    spacesObject.odataUrl = `$filter=substringof('${encodeURIComponent(gblLoggedInEmail)}', membersList)`;
    var options = {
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
        var ntf = new voltmx.mvc.Navigation("frmDashboard");
        ntf.navigate({
            "spacesData": spacesData
        });
        voltmx.application.dismissLoadingScreen();
    }, function(error) {
        voltmx.print("GET Failed: " + JSON.stringify(error));
        voltmx.application.dismissLoadingScreen();
    });
}

function verifyUserAlreadyExists(email, name) {
    voltmx.print("AISplitPay Log ---------> verifyUserAlreadyExists() ############# ");
    voltmx.application.showLoadingScreen(null, "Please wait...", constants.LOADING_SCREEN_POSITION_ONLY_CENTER, true, true, {});
    var splitPayDBObjService = voltmx.sdk.getCurrentInstance().getObjectService("SplitPayStorageObjSvc", {
        access: "online"
    });
    var dataObject = new voltmx.sdk.dto.DataObject("Members");
    //   dataObject.odataUrl = "$filter=email eq '" + email + "' and SoftDeleteFlag ne true";
    dataObject.odataUrl = "$filter=email eq '" + email + "'";
    var options = {
        dataObject: dataObject
    };
    splitPayDBObjService.fetch(options, function(response) {
        voltmx.print("GET Success: " + JSON.stringify(response));
        var users = response.records;
        if (users && users.length > 0) {
            gblUserFullName = users[0].name;
            gblLoggedInEmail = users[0].email;
            voltmx.print("AISplitPay Log ---------> User already exists ############# ");
            //         navigateToDashboard();
            if (glbFromInvitePage === "true" && !glbIsUserAddedSpace) {
                addMemberToSpaceFromInvitation(email);
            } else {
                let ntf = new voltmx.mvc.Navigation("frmDashboard");
                ntf.navigate();
            }
        } else {
            addGoogleAccountAndNavigateToDashboard(email, name);
        }
        voltmx.application.dismissLoadingScreen();
    }, function(error) {
        voltmx.print("GET Failed: " + JSON.stringify(error));
        //       alert("Login Failed! Please enter valid credentials.");
        voltmx.application.dismissLoadingScreen();
    });
}

function addGoogleAccountAndNavigateToDashboard(email, name) {
    voltmx.print("AISplitPay Log ---------> addGoogleAccountAndNavigateToDashboard() ############# ");
    voltmx.application.showLoadingScreen(null, "Please wait...", constants.LOADING_SCREEN_POSITION_ONLY_CENTER, true, true, {});
    let splitPayDBObjService = voltmx.sdk.getCurrentInstance().getObjectService("SplitPayStorageObjSvc", {
        access: "online"
    });
    let userRecord = {
        "name": name,
        "email": email,
        "password": null,
        "phone": null,
        "provider": "google"
    };
    let userObject = new voltmx.sdk.dto.DataObject("Members");
    userObject.setRecord(userRecord);
    let options = {
        "dataObject": userObject
    };
    splitPayDBObjService.create(options, function(response) {
        voltmx.print("User created successfully: " + JSON.stringify(response));
        alert("User created successfully");
        gblLoggedInEmail = email;
        gblUserFullName = name;
        //        navigateToDashboard()
        if (glbFromInvitePage === "true" && !glbIsUserAddedSpace) {
            addMemberToSpaceFromInvitation(email);
        } else {
            let ntf = new voltmx.mvc.Navigation("frmDashboard");
            ntf.navigate();
        }
    }, function(error) {
        voltmx.print("User creation failed: " + JSON.stringify(error));
        if (error.opstatus === 20004) alert("This email already exists. Please try with different email.");
        else alert("User creation failed! Please try again later.");
    });
}

function addMemberToSpaceFromInvitation(email) {
    voltmx.application.showLoadingScreen(null, "Please wait...", constants.LOADING_SCREEN_POSITION_ONLY_CENTER, true, true, {});
    voltmx.print("AISplitPay Log ---------> addMemberToSpaceFromInvitation() ############# ");
    let splitPayDBObjService = voltmx.sdk.getCurrentInstance().getObjectService("SplitPayStorageObjSvc", {
        access: "online"
    });
    let spacesObject = new voltmx.sdk.dto.DataObject("Spaces");
    spacesObject.odataUrl = "$filter=space_id eq '" + glbInviteSpaceID + "' and (SoftDeleteFlag ne true or SoftDeleteFlag eq null)";
    let spaceOptions = {
        dataObject: spacesObject
    };
    splitPayDBObjService.fetch(spaceOptions, function(spacesResponse) {
        voltmx.print("GET Spaces Success: " + JSON.stringify(spacesResponse));
        let spaces = spacesResponse.records;
        let membersList = "";
        if (spaces && spaces.length > 0) {
            membersList = spaces[0].membersList
        }
        // Add user to space - update memberList 
        membersList = membersList + "," + email;
        let spacesUpdateobject = new voltmx.sdk.dto.DataObject("Spaces");
        spacesUpdateobject.addField("space_id", glbInviteSpaceID);
        spacesUpdateobject.addField("membersList", membersList);
        let options = {
            "dataObject": spacesUpdateobject
        };
        splitPayDBObjService.update(options, function(response) {
            voltmx.print("User is added to Space successfully: " + JSON.stringify(response));
            //           alert("Success! Your new Space and virtual card are ready. Tap to view the details.");
            glbIsUserAddedSpace = true;
            if (gblLoggedInEmail === null || gblLoggedInEmail === "") {
                let ntf = new voltmx.mvc.Navigation("frmLinkAccount");
                ntf.navigate();
            } else {
                let ntf = new voltmx.mvc.Navigation("frmDashboard");
                ntf.navigate();
            }
            voltmx.application.dismissLoadingScreen();
        }, function(error) {
            voltmx.print("Space creation failed: " + JSON.stringify(error));
            alert("Error in adding user to Dorian Apartment ");
            voltmx.application.dismissLoadingScreen();
        });
    }, function(error) {
        voltmx.print("GET Spaces Failed: " + JSON.stringify(error));
        alert("Error in adding user to Dorian Apartment ");
        voltmx.application.dismissLoadingScreen();
    });
}

function generateRandom16DigitNumber() {
    let number = '';
    for (let i = 0; i < 16; i++) {
        const digit = Math.floor(Math.random() * 10); // Random digit from 0-9
        // Prevent the first digit from being 0
        if (i === 0 && digit === 0) {
            i--;
            continue;
        }
        number += digit.toString();
    }
    return number;
}

function deleteMemberFromSpaceFromInvitation(email, spaceId, membersList) {
    voltmx.application.showLoadingScreen(null, "Please wait...", constants.LOADING_SCREEN_POSITION_ONLY_CENTER, true, true, {});
    voltmx.print("AISplitPay Log ---------> addMemberToSpaceFromInvitation() ############# ");
    let splitPayDBObjService = voltmx.sdk.getCurrentInstance().getObjectService("SplitPayStorageObjSvc", {
        access: "online"
    });
    let spacesUpdateobject = new voltmx.sdk.dto.DataObject("Spaces");
    spacesUpdateobject.addField("space_id", spaceId);
    spacesUpdateobject.addField("membersList", membersList);
    let options = {
        "dataObject": spacesUpdateobject
    };
    splitPayDBObjService.update(options, function(response) {
        alert("Member " + email + " deleted from the space");
        voltmx.application.dismissLoadingScreen();
    }, function(error) {
        voltmx.print("Space creation failed: " + JSON.stringify(error));
        alert("Error in deleting the " + email + " from the space. Please try again later !");
        voltmx.application.dismissLoadingScreen();
    });
}
var ClipData = java.import('android.content.ClipData');
var ClipboardManager = java.import('android.content.ClipboardManager');
var Contexts = java.import('android.content.Context');
var KonyMain = java.import('com.konylabs.android.KonyMain');
var context = KonyMain.getActivityContext();
var myClipboard = context.getSystemService(Contexts.CLIPBOARD_SERVICE);

function copyText(text) {
    var myClip = ClipData.newPlainText("text", text);
    myClipboard.setPrimaryClip(myClip);
}

function pasteText() {
    var abc = myClipboard.getPrimaryClip();
    var item = abc.getItemAt(0);
    var text = item.getText().toString();
    Form1.lblPastedText.text = text
}

function maskCardNumber(cardNumber) {
    cardNumber = String(cardNumber);
    // Take last 4 digits
    let lastFour = cardNumber.slice(-4);
    // Return masked format **** **** **** 1234
    return "**** **** **** " + lastFour;
}