define("frmWelcome", function() {
    return function(controller) {
        function addWidgetsfrmWelcome() {
            this.setDefaultUnit(voltmx.flex.DP);
            var segWelcome = new voltmx.ui.SegmentedUI2({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "data": [{
                    "ButtonRound": "Skip",
                    "imgIcon": "welcome_icon1.png",
                    "lblText": "Split Expenses Made Easy"
                }, {
                    "ButtonRound": "Skip",
                    "imgIcon": "welcome_icon2.png",
                    "lblText": "Create Space & Set Rules"
                }, {
                    "ButtonRound": "Skip",
                    "imgIcon": "welcome_icon3.png",
                    "lblText": "Provision Virtual Cards"
                }, {
                    "ButtonRound": "Get Started",
                    "imgIcon": "welcome_icon4.png",
                    "lblText": "Automate Transactions"
                }],
                "groupCells": false,
                "height": "100%",
                "id": "segWelcome",
                "isVisible": true,
                "left": "0dp",
                "needPageIndicator": true,
                "pageOffDotImage": "pageoffdot.png",
                "pageOnDotImage": "pageondot.png",
                "retainSelection": false,
                "rowFocusSkin": "seg2Focus",
                "rowSkin": "Copyseg0d56e833d90c745",
                "rowTemplate": "flxMain",
                "scrollingEvents": {},
                "sectionHeaderSkin": "sliPhoneSegmentHeader",
                "selectionBehavior": constants.SEGUI_DEFAULT_BEHAVIOR,
                "separatorColor": "aaaaaa00",
                "separatorRequired": true,
                "separatorThickness": 1,
                "showScrollbars": false,
                "top": "0dp",
                "viewType": constants.SEGUI_VIEW_TYPE_PAGEVIEW,
                "widgetDataMap": {
                    "ButtonRound": "ButtonRound",
                    "flxMain": "flxMain",
                    "imgIcon": "imgIcon",
                    "lblText": "lblText"
                },
                "width": "100%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            this.add(segWelcome);
        };
        return [{
            "addWidgets": addWidgetsfrmWelcome,
            "enabledForIdleTimeout": false,
            "id": "frmWelcome",
            "layoutType": voltmx.flex.FREE_FORM,
            "needAppMenu": false,
            "skin": "sknfrmBlackbg",
            "appName": "AISplitPay"
        }, {
            "displayOrientation": constants.FORM_DISPLAY_ORIENTATION_PORTRAIT,
            "layoutType": voltmx.flex.FREE_FORM,
            "paddingInPixel": false
        }, {
            "footerOverlap": false,
            "headerOverlap": false,
            "menuPosition": constants.FORM_MENU_POSITION_AFTER_APPMENU,
            "retainScrollPosition": false,
            "titleBar": true,
            "titleBarSkin": "slTitleBar",
            "windowSoftInputMode": constants.FORM_ADJUST_RESIZE
        }]
    }
});