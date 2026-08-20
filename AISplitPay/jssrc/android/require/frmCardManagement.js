define("frmCardManagement", function() {
    return function(controller) {
        function addWidgetsfrmCardManagement() {
            this.setDefaultUnit(voltmx.flex.DP);
            var flxMain = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "height": "100%",
                "id": "flxMain",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_VERTICAL,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxMain.setDefaultUnit(voltmx.flex.DP);
            var headerContainer25 = new voltmx.ui.FlexContainer({
                "clipBounds": true,
                "height": "56dp",
                "id": "headerContainer25",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "0dp",
                "masterType": constants.MASTER_TYPE_USERWIDGET,
                "isModalContainer": false,
                "skin": "headerContainerSknMaster",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            headerContainer25.setDefaultUnit(voltmx.flex.DP);
            var headerTitleLabel = new voltmx.ui.Label({
                "centerX": "55%",
                "centerY": "50%",
                "height": "100%",
                "id": "headerTitleLabel",
                "isVisible": true,
                "right": "72dp",
                "skin": "headerTitleSkinMaster",
                "text": "Card Management",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "width": "200dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var headerIconRight = new voltmx.ui.Label({
                "height": "100%",
                "id": "headerIconRight",
                "isVisible": false,
                "right": 11,
                "skin": "headerPlusIconSkin",
                "text": "",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "0dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var headerIconLeft = new voltmx.ui.Label({
                "height": "100%",
                "id": "headerIconLeft",
                "isVisible": true,
                "left": "4dp",
                "skin": "headerBackIconSkin",
                "text": "",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "0dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var headerButtonLeft = new voltmx.ui.Button({
                "focusSkin": "headerIconCartSkin",
                "id": "headerButtonLeft",
                "isVisible": true,
                "left": "0dp",
                "onClick": controller.AS_Button_hc1c38a3ed9c42119847b76859ef9fdf,
                "skin": "headerButtonBackSkin",
                "text": "Back",
                "top": "0dp",
                "width": "76dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "displayText": false,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var headerButtonRight = new voltmx.ui.Button({
                "focusSkin": "headerIconCartSkin",
                "height": "100%",
                "id": "headerButtonRight",
                "isVisible": false,
                "right": "0dp",
                "skin": "headerButtonClearSkin",
                "text": "Settings",
                "top": "0dp",
                "width": "40dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "displayText": false,
                "padding": [15, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            headerContainer25.add(headerTitleLabel, headerIconRight, headerIconLeft, headerButtonLeft, headerButtonRight);
            var lblCardControls = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblCardControls",
                "isVisible": true,
                "left": "0",
                "skin": "CopysknWelcome",
                "text": "Card Controls",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "5%",
                "width": "89%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var flxBlockCard = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerX": "50%",
                "clipBounds": false,
                "height": "90dp",
                "id": "flxBlockCard",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_HORIZONTAL,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "CopyslFbox0gfddd3a8d70d4f",
                "top": "3%",
                "width": "89%",
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxBlockCard.setDefaultUnit(voltmx.flex.DP);
            var switchSplitEqually = new voltmx.ui.Switch({
                "centerY": "50%",
                "height": "50dp",
                "id": "switchSplitEqually",
                "isVisible": true,
                "left": "10dp",
                "leftSideText": "ON",
                "rightSideText": "OFF",
                "selectedIndex": 0,
                "skin": "defSwitchNormal",
                "top": "0dp",
                "width": "80dp",
                "zIndex": 1
            }, {
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var flxBlockLabels = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerY": "50%",
                "clipBounds": false,
                "height": "100%",
                "id": "flxBlockLabels",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_VERTICAL,
                "left": "20dp",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "0dp",
                "width": "100%",
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxBlockLabels.setDefaultUnit(voltmx.flex.DP);
            var Label0j974bd8cc87049 = new voltmx.ui.Label({
                "centerY": "35%",
                "id": "Label0j974bd8cc87049",
                "isVisible": true,
                "skin": "Copysknlblwhite0b549827bdaba46",
                "text": "Block card",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": 0,
                "width": "100%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var CopyLabel0f2a909be610d41 = new voltmx.ui.Label({
                "id": "CopyLabel0f2a909be610d41",
                "isVisible": true,
                "skin": "sknLblWhiteLink",
                "text": "Split All Expenses Equally",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "5dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            flxBlockLabels.add(Label0j974bd8cc87049, CopyLabel0f2a909be610d41);
            flxBlockCard.add(switchSplitEqually, flxBlockLabels);
            var lblSpendingLimits = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblSpendingLimits",
                "isVisible": true,
                "left": "0",
                "skin": "CopysknWelcome",
                "text": "Spending Limits",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "6%",
                "width": "89%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var flxMonthlyLimits = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerX": "50.00%",
                "clipBounds": false,
                "height": "90dp",
                "id": "flxMonthlyLimits",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_VERTICAL,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "CopyslFbox0gfddd3a8d70d4f",
                "top": "3.00%",
                "width": "89%",
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxMonthlyLimits.setDefaultUnit(voltmx.flex.DP);
            var lblAvailableCredit = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblAvailableCredit",
                "isVisible": true,
                "skin": "CopysknLblCardNumber0i02f7f8d6ce34e",
                "text": "Monthly Limit: $15000 / $30000 used",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "20dp",
                "width": "89%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var sliderMonthlyLimit = new voltmx.ui.Slider({
                "centerX": "50%",
                "height": "10dp",
                "id": "sliderMonthlyLimit",
                "isVisible": true,
                "leftSkin": "CopyslSliderLeftBlue0bf7c8162cb9948",
                "max": 100,
                "min": 0,
                "rightSkin": "CopyslSliderRightBlue0d7a7d2db7f7441",
                "selectedValue": 40,
                "step": 1,
                "thumbImage": "slider_android.png",
                "top": "10dp",
                "width": "89%",
                "zIndex": 1
            }, {}, {
                "thickness": 15
            });
            flxMonthlyLimits.add(lblAvailableCredit, sliderMonthlyLimit);
            var flxWeeklyLimits = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerX": "50.00%",
                "clipBounds": false,
                "height": "90dp",
                "id": "flxWeeklyLimits",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_VERTICAL,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "CopyslFbox0gfddd3a8d70d4f",
                "top": "3.00%",
                "width": "89%",
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxWeeklyLimits.setDefaultUnit(voltmx.flex.DP);
            var CopylblAvailableCredit0e03c290df6c541 = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "CopylblAvailableCredit0e03c290df6c541",
                "isVisible": true,
                "skin": "CopysknLblCardNumber0i02f7f8d6ce34e",
                "text": "Weekly Limit: $3500 / $7000 used",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "20dp",
                "width": "89%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var CopysliderMonthlyLimit0j57b6fda825e4c = new voltmx.ui.Slider({
                "centerX": "50%",
                "height": "10dp",
                "id": "CopysliderMonthlyLimit0j57b6fda825e4c",
                "isVisible": true,
                "leftSkin": "CopyslSliderLeftBlue0bf7c8162cb9948",
                "max": 100,
                "min": 0,
                "rightSkin": "CopyslSliderRightBlue0d7a7d2db7f7441",
                "selectedValue": 40,
                "step": 1,
                "thumbImage": "slider_android.png",
                "top": "10dp",
                "width": "89%",
                "zIndex": 1
            }, {}, {
                "thickness": 15
            });
            flxWeeklyLimits.add(CopylblAvailableCredit0e03c290df6c541, CopysliderMonthlyLimit0j57b6fda825e4c);
            var flxDailyLimit = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerX": "50.00%",
                "clipBounds": false,
                "height": "90dp",
                "id": "flxDailyLimit",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_VERTICAL,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "CopyslFbox0gfddd3a8d70d4f",
                "top": "3.00%",
                "width": "89%",
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxDailyLimit.setDefaultUnit(voltmx.flex.DP);
            var CopylblAvailableCredit0g503a8862fa440 = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "CopylblAvailableCredit0g503a8862fa440",
                "isVisible": true,
                "skin": "CopysknLblCardNumber0i02f7f8d6ce34e",
                "text": "Daily Limit: $500 / $1000 used",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "20dp",
                "width": "89%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var CopysliderMonthlyLimit0j47a8ea60f7a4b = new voltmx.ui.Slider({
                "centerX": "50%",
                "height": "10dp",
                "id": "CopysliderMonthlyLimit0j47a8ea60f7a4b",
                "isVisible": true,
                "leftSkin": "CopyslSliderLeftBlue0bf7c8162cb9948",
                "max": 100,
                "min": 0,
                "rightSkin": "CopyslSliderRightBlue0d7a7d2db7f7441",
                "selectedValue": 40,
                "step": 1,
                "thumbImage": "slider_android.png",
                "top": "10dp",
                "width": "89%",
                "zIndex": 1
            }, {}, {
                "thickness": 15
            });
            flxDailyLimit.add(CopylblAvailableCredit0g503a8862fa440, CopysliderMonthlyLimit0j47a8ea60f7a4b);
            flxMain.add(headerContainer25, lblCardControls, flxBlockCard, lblSpendingLimits, flxMonthlyLimits, flxWeeklyLimits, flxDailyLimit);
            this.add(flxMain);
        };
        return [{
            "addWidgets": addWidgetsfrmCardManagement,
            "enabledForIdleTimeout": false,
            "id": "frmCardManagement",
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