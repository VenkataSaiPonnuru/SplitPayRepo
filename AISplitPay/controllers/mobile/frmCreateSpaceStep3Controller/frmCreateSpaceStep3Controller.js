define({ 

  createSpace: function(){
    voltmx.print("AISplitPay Log ---------> createAccount() ############# ");
    voltmx.application.showLoadingScreen(null, "Please wait...", constants.LOADING_SCREEN_POSITION_ONLY_CENTER, true, true, {});
    let splitPayDBObjService = voltmx.sdk.getCurrentInstance().getObjectService("SplitPayStorageObjSvc", {access: "online"});

    let spaceRecord = {
      "space_id": gblSpaceObject.spaceId,
      "name": gblSpaceObject.spaceName,
      "spaceIcon": gblSpaceObject.spaceIcon,
      "created_by_email" : gblSpaceObject.spaceCreatedBy,
      "description": gblSpaceObject.spaceName,
      "membersList" : gblSpaceObject.memebersList,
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
    },function(error) {
      voltmx.print("Space creation failed: " + JSON.stringify(error));
      alert("Space creation failed ! Please try again later.");   
      voltmx.application.dismissLoadingScreen();
    });
  }



});