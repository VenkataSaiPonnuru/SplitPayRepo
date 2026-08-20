//startup.js
var globalhttpheaders = {};
var appConfig = {
    appId: "AISplitPay",
    appName: "AISplitPay",
    appVersion: "1.0.0",
    isturlbase: "https://voltmxtechnohub.hclvoltmx.net/services",
    isDebug: true,
    isMFApp: true,
    appKey: "adb71b1a76c8057e69f5b9b8cccba9b6",
    appSecret: "1f0ed5fb0b20e3e9ecd07c97b78dfd5",
    serviceUrl: "https://100000032.auth.hclvoltmx.net/appconfig",
    svcDoc: {
        "identity_meta": {
            "SplitPayGoogleIdentity": {
                "success_url": "allow_any"
            }
        },
        "app_version": "1.0",
        "baseId": "aae45fe0-5eaa-44db-93cf-17bf7c21d427",
        "app_default_version": "1.0",
        "login": [{
            "provider_type": "oauth2",
            "enable_identity_pkce": true,
            "alias": "SplitPayGoogleIdentity",
            "type": "oauth2",
            "prov": "SplitPayGoogleIdentity",
            "url": "https://100000032.auth.hclvoltmx.net"
        }],
        "services_meta": {
            "voltmxmpBotFrameworkSplitPay": {
                "type": "integsvc",
                "version": "1.0",
                "url": "https://voltmxtechnohub.hclvoltmx.net/services/voltmxmpBotFrameworkSplitPay"
            },
            "CAASWebhook": {
                "type": "integsvc",
                "version": "1.0",
                "url": "https://voltmxtechnohub.hclvoltmx.net/services/CAASWebhook"
            },
            "MockDataBankingSplitPay": {
                "type": "integsvc",
                "version": "1.0",
                "url": "https://voltmxtechnohub.hclvoltmx.net/services/MockDataBankingSplitPay"
            },
            "SplitPayStorageObjSvc": {
                "offline": false,
                "metadata_url": "https://voltmxtechnohub.hclvoltmx.net/services/metadata/v1/SplitPayStorageObjSvc",
                "type": "objectsvc",
                "version": "1.0",
                "url": "https://voltmxtechnohub.hclvoltmx.net/services/data/v1/SplitPayStorageObjSvc"
            },
            "SpliPayServices": {
                "type": "integsvc",
                "version": "1.0",
                "url": "https://voltmxtechnohub.hclvoltmx.net/services/SpliPayServices"
            },
            "AISplitPay_RealTime_Settlement": {
                "type": "integsvc",
                "version": "1.0",
                "url": "n/a"
            }
        },
        "selflink": "https://100000032.auth.hclvoltmx.net/appconfig",
        "integsvc": {
            "_internal_logout": "https://voltmxtechnohub.hclvoltmx.net/services/IST",
            "voltmxmpBotFrameworkSplitPay": "https://voltmxtechnohub.hclvoltmx.net/services/voltmxmpBotFrameworkSplitPay",
            "CAASWebhook": "https://voltmxtechnohub.hclvoltmx.net/services/CAASWebhook",
            "MockDataBankingSplitPay": "https://voltmxtechnohub.hclvoltmx.net/services/MockDataBankingSplitPay",
            "SpliPayServices": "https://voltmxtechnohub.hclvoltmx.net/services/SpliPayServices",
            "AISplitPay_RealTime_Settlement": "n/a"
        },
        "service_doc_etag": "00000199633DE200",
        "appId": "bc3e9537-05b4-4875-905d-e63f25a73c18",
        "identity_features": {
            "reporting_params_header_allowed": true
        },
        "name": "AI - SplitPay",
        "reportingsvc": {
            "session": "https://voltmxtechnohub.hclvoltmx.net/services/IST",
            "custom": "https://voltmxtechnohub.hclvoltmx.net/services/CMS"
        }
    },
    runtimeAppVersion: "1.0",
    eventTypes: ["FormEntry", "Error", "Crash"],
};
sessionID = "";

function setAppBehaviors() {
    voltmx.application.setApplicationBehaviors({
        applyMarginPaddingInBCGMode: false,
        adherePercentageStrictly: true,
        retainSpaceOnHide: true,
        marginsIncludedInWidgetContainerWeight: true,
        isMVC: true,
        APILevel: 9500,
        isCompositeApp: false
    });
};

function themeCallBack() {
    initializeGlobalVariables();
    applicationController = require("applicationController");
    callAppMenu();
    voltmx.application.setApplicationInitializationEvents({
        init: applicationController.appInit,
        appservice: function(eventObject) {
            var value = applicationController.AS_AppEvents_f2e2c7ff2ce84f6b974110b7e2c47615(eventObject);
            return value;
        },
        postappinit: function(eventObj) {
            return applicationController.postAppInitCallBack(eventObj);
        },
        showstartupform: function() {
            new voltmx.mvc.Navigation("frmWelcome").navigate();
        }
    });
};

function onSuccess(oldlocalname, newlocalename, info) {
    loadResources();
};

function onFailure(errorcode, errormsg, info) {
    loadResources();
};

function loadResources() {
    _kony.mvc.initCompositeApp(false);
    globalhttpheaders = {};
    voltmx.os.loadLibrary({
        "javaclassname": "com.konylabs.ffi.N_KonyLogger"
    });
    voltmx.os.loadLibrary({
        "javaclassname": "com.konylabs.ffi.N_binarydata"
    });
    sdkInitConfig = {
        "appConfig": appConfig,
        "isMFApp": appConfig.isMFApp,
        "appKey": appConfig.appKey,
        "appSecret": appConfig.appSecret,
        "eventTypes": appConfig.eventTypes,
        "serviceUrl": appConfig.serviceUrl
    }
    voltmx.setupsdks(sdkInitConfig, onSuccessSDKCallBack, onSuccessSDKCallBack);
};

function onSuccessSDKCallBack() {
    voltmx.theme.setCurrentTheme("default", themeCallBack, themeCallBack);
}
voltmx.application.setApplicationMode(constants.APPLICATION_MODE_NATIVE);
//This is the entry point for the application.When Locale comes,Local API call will be the entry point.
voltmx.i18n.setDefaultLocaleAsync("ar", onSuccess, onFailure, null);
debugger;