define("frmSpaceDetails", function() {
    return function(controller) {
        function addWidgetsfrmSpaceDetails() {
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
                "centerX": "52%",
                "centerY": "50%",
                "height": "100%",
                "id": "headerTitleLabel",
                "isVisible": true,
                "right": "72dp",
                "skin": "headerTitleSkinMaster",
                "text": "Downtown Apartment",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "width": voltmx.flex.USE_PREFERRED_SIZE,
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
                "text": ":",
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
                "onClick": controller.AS_Button_fa5b681c86b5471fa5f47acf0d88f47a,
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
            var Cog = new voltmx.ui.Label({
                "centerY": "50%",
                "height": "100%",
                "id": "Cog",
                "isVisible": true,
                "onTouchStart": controller.AS_Label_d85483507b1b4699b3080c36cc83379e,
                "right": "11dp",
                "skin": "slFontAwesomeIcon0d0ec7883aa5a4d",
                "text": "",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "10dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            headerContainer25.add(headerTitleLabel, headerIconRight, headerIconLeft, headerButtonLeft, headerButtonRight, Cog);
            var flxCard = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "height": "28%",
                "id": "flxCard",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "3%",
                "width": "100%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxCard.setDefaultUnit(voltmx.flex.DP);
            var imgVirtualCard = new voltmx.ui.Image2({
                "height": "100%",
                "id": "imgVirtualCard",
                "isVisible": true,
                "left": "0dp",
                "skin": "slImage",
                "src": "virtualcard.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var flxCardDetails = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_HEIGHT,
                "clipBounds": false,
                "id": "flxCardDetails",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_VERTICAL,
                "left": "40dp",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "130dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxCardDetails.setDefaultUnit(voltmx.flex.DP);
            var lblCardNumber = new voltmx.ui.Label({
                "id": "lblCardNumber",
                "isVisible": true,
                "left": "0dp",
                "skin": "sknLblCardNumber",
                "text": "1234  ***** 1234 1234",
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
            var flxCvvExp = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_HEIGHT,
                "clipBounds": false,
                "id": "flxCvvExp",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_HORIZONTAL,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "5dp",
                "width": "100%",
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxCvvExp.setDefaultUnit(voltmx.flex.DP);
            var lblEXp = new voltmx.ui.Label({
                "id": "lblEXp",
                "isVisible": true,
                "left": "0dp",
                "skin": "sknlLblCardDetails",
                "text": "EXP 11/29",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "5dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var lblCVV = new voltmx.ui.Label({
                "id": "lblCVV",
                "isVisible": true,
                "left": "20dp",
                "skin": "sknlLblCardDetails",
                "text": "CVV ***",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "5dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            flxCvvExp.add(lblEXp, lblCVV);
            flxCardDetails.add(lblCardNumber, flxCvvExp);
            flxCard.add(imgVirtualCard, flxCardDetails);
            var flxCardOperations = new voltmx.ui.FlexContainer({
                "centerX": "50%",
                "clipBounds": true,
                "height": "50dp",
                "id": "flxCardOperations",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "0dp",
                "masterType": constants.MASTER_TYPE_USERWIDGET,
                "isModalContainer": false,
                "skin": "slFbox0b0780ea0f7ad42",
                "top": "2%",
                "width": "89%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxCardOperations.setDefaultUnit(voltmx.flex.DP);
            var ContainerButtonBorderTripleLeft = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "bottom": "0dp",
                "clipBounds": true,
                "id": "ContainerButtonBorderTripleLeft",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "0dp",
                "masterType": constants.MASTER_TYPE_USERWIDGET,
                "isModalContainer": false,
                "skin": "slFbox0b0780ea0f7ad42",
                "top": "0dp",
                "width": "49%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            ContainerButtonBorderTripleLeft.setDefaultUnit(voltmx.flex.DP);
            var ButtonBorderTripleLeft = new voltmx.ui.Button({
                "bottom": "5dp",
                "id": "ButtonBorderTripleLeft",
                "isVisible": true,
                "left": "10dp",
                "onClick": controller.AS_Button_gd632871743b43018b23fd51d4aabe8b,
                "right": "5dp",
                "skin": "CopyButtonSkinNormal0a7838d0d71a546",
                "text": "Add to Wallet",
                "top": "5dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "displayText": true,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            ContainerButtonBorderTripleLeft.add(ButtonBorderTripleLeft);
            var ContainerButtonBorderTripleRight = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "bottom": "0dp",
                "clipBounds": true,
                "id": "ContainerButtonBorderTripleRight",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "masterType": constants.MASTER_TYPE_USERWIDGET,
                "isModalContainer": false,
                "right": "0dp",
                "skin": "slFbox0b0780ea0f7ad42",
                "top": "0dp",
                "width": "49%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            ContainerButtonBorderTripleRight.setDefaultUnit(voltmx.flex.DP);
            var ButtonBorderTripleRight = new voltmx.ui.Button({
                "bottom": "5dp",
                "id": "ButtonBorderTripleRight",
                "isVisible": true,
                "left": "5dp",
                "onClick": controller.AS_Button_cd19f2a022574f4dbc2f9313307e5dea,
                "right": "10dp",
                "skin": "sknBtnTransBgWhitefont100",
                "text": "Card Management",
                "top": "5dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "displayText": true,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            ContainerButtonBorderTripleRight.add(ButtonBorderTripleRight);
            flxCardOperations.add(ContainerButtonBorderTripleLeft, ContainerButtonBorderTripleRight);
            var lblSeparator = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "6dp",
                "id": "lblSeparator",
                "isVisible": true,
                "skin": "CopydefLabel0cc36c865fdaf4b",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "2%",
                "width": "100%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var lblAvailableCredit = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblAvailableCredit",
                "isVisible": false,
                "skin": "sknLblCardNumber",
                "text": "$234567894",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "3%",
                "width": "89%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var Slider0a48a7794d7b24c = new voltmx.ui.Slider({
                "centerX": "50%",
                "height": "6dp",
                "id": "Slider0a48a7794d7b24c",
                "isVisible": false,
                "leftSkin": "CopyslSliderLeftBlue0bf7c8162cb9948",
                "max": 100,
                "min": 0,
                "rightSkin": "CopyslSliderRightBlue0d7a7d2db7f7441",
                "selectedValue": 40,
                "step": 1,
                "thumbImage": "slider_android.png",
                "top": "1%",
                "width": "89%",
                "zIndex": 1
            }, {}, {
                "thickness": 15
            });
            var FlexGroup0cbfa4cdce0864c = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_HEIGHT,
                "centerX": "50%",
                "clipBounds": false,
                "id": "FlexGroup0cbfa4cdce0864c",
                "isVisible": false,
                "layoutType": voltmx.flex.FLOW_HORIZONTAL,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "1%",
                "width": "89%",
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            FlexGroup0cbfa4cdce0864c.setDefaultUnit(voltmx.flex.DP);
            var lblAvailableCreditt = new voltmx.ui.Label({
                "id": "lblAvailableCreditt",
                "isVisible": true,
                "left": "0dp",
                "skin": "sknLblCardNumber",
                "text": "Avilable Credit",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "width": "50%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var lblCredits = new voltmx.ui.Label({
                "id": "lblCredits",
                "isVisible": true,
                "skin": "sknLblCardNumber",
                "text": "Credits",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "width": "50%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_RIGHT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            FlexGroup0cbfa4cdce0864c.add(lblAvailableCreditt, lblCredits);
            var CopylblAvailableCreditt0b9738d20192a4a = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "CopylblAvailableCreditt0b9738d20192a4a",
                "isVisible": true,
                "left": "0dp",
                "skin": "sknLblCardNumber",
                "text": "Recent Transactions",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "2%",
                "width": "89%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var segTransactions = new voltmx.ui.SegmentedUI2({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerX": "50%",
                "data": [{
                    "imgTransaction": "",
                    "lblAmount": "",
                    "lblDate": "",
                    "lblMerchant": "",
                    "spaceId": "",
                    "transId": ""
                }],
                "groupCells": false,
                "height": "30%",
                "id": "segTransactions",
                "isVisible": true,
                "left": "6dp",
                "needPageIndicator": true,
                "onRowClick": controller.AS_Segment_c231d5666b4e4cdaaece99d8d70699e2,
                "pageOffDotImage": "pageoffdot.png",
                "pageOnDotImage": "pageondot.png",
                "retainSelection": false,
                "rowSkin": "Copyseg0acda0fb9f49743",
                "rowTemplate": "CopyflxContactsTemplate0ad3660095ad448",
                "scrollingEvents": {},
                "sectionHeaderSkin": "sliPhoneSegmentHeader",
                "selectionBehavior": constants.SEGUI_DEFAULT_BEHAVIOR,
                "separatorColor": "aaaaaa00",
                "separatorRequired": true,
                "separatorThickness": 1,
                "showScrollbars": false,
                "top": "15dp",
                "viewType": constants.SEGUI_VIEW_TYPE_TABLEVIEW,
                "widgetDataMap": {
                    "CopyflxContactsTemplate0ad3660095ad448": "CopyflxContactsTemplate0ad3660095ad448",
                    "flxImage": "flxImage",
                    "imgTransaction": "imgTransaction",
                    "lblAmount": "lblAmount",
                    "lblDate": "lblDate",
                    "lblMerchant": "lblMerchant"
                },
                "width": "89%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            flxMain.add(headerContainer25, flxCard, flxCardOperations, lblSeparator, lblAvailableCredit, Slider0a48a7794d7b24c, FlexGroup0cbfa4cdce0864c, CopylblAvailableCreditt0b9738d20192a4a, segTransactions);
            this.add(flxMain);
        };
        return [{
            "addWidgets": addWidgetsfrmSpaceDetails,
            "enabledForIdleTimeout": false,
            "id": "frmSpaceDetails",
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