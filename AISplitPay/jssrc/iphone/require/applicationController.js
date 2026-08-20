define({
    appInit: function(params) {
        skinsInit();
        voltmx.application.setCheckBoxSelectionImageAlignment(constants.CHECKBOX_SELECTION_IMAGE_ALIGNMENT_RIGHT);
        voltmx.application.setDefaultTextboxPadding(false);
        voltmx.application.setRespectImageSizeForImageWidgetAlignment(true);
        voltmx.mvc.registry.add("konylogin.ACMELogin", {
            "viewName": "ACMELogin",
            "controllerName": "ACMELoginController"
        });
        voltmx.application.registerMaster({
            "namespace": "konylogin",
            "classname": "ACMELogin",
            "name": "konylogin.ACMELogin"
        });
        voltmx.mvc.registry.add("flxSampleRowTemplate", {
            "viewName": "flxSampleRowTemplate",
            "controllerName": "flxSampleRowTemplateController"
        });
        voltmx.mvc.registry.add("flxSectionHeaderTemplate", {
            "viewName": "flxSectionHeaderTemplate",
            "controllerName": "flxSectionHeaderTemplateController"
        });
        voltmx.mvc.registry.add("flxContactsTemplate", {
            "viewName": "flxContactsTemplate",
            "controllerName": "flxContactsTemplateController"
        });
        voltmx.mvc.registry.add("flxMain", {
            "viewName": "flxMain",
            "controllerName": "flxMainController"
        });
        voltmx.mvc.registry.add("frmCreateSpaceStep1", {
            "viewName": "frmCreateSpaceStep1",
            "controllerName": "frmCreateSpaceStep1Controller"
        });
        voltmx.mvc.registry.add("frmCreateSpaceStep2", {
            "viewName": "frmCreateSpaceStep2",
            "controllerName": "frmCreateSpaceStep2Controller"
        });
        voltmx.mvc.registry.add("frmCreateSpaceStep3", {
            "viewName": "frmCreateSpaceStep3",
            "controllerName": "frmCreateSpaceStep3Controller"
        });
        voltmx.mvc.registry.add("frmDashboard", {
            "viewName": "frmDashboard",
            "controllerName": "frmDashboardController"
        });
        voltmx.mvc.registry.add("frmLogin", {
            "viewName": "frmLogin",
            "controllerName": "frmLoginController"
        });
        voltmx.mvc.registry.add("frmSpaceDetails", {
            "viewName": "frmSpaceDetails",
            "controllerName": "frmSpaceDetailsController"
        });
        voltmx.mvc.registry.add("frmWelcome", {
            "viewName": "frmWelcome",
            "controllerName": "frmWelcomeController"
        });
        setAppBehaviors();
    },
    postAppInitCallBack: function(eventObj) {},
    appmenuseq: function() {
        new voltmx.mvc.Navigation("frmWelcome").navigate();
    }
});