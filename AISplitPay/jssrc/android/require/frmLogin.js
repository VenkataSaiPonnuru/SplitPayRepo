define("frmLogin", function() {
    return function(controller) {
        function addWidgetsfrmLogin() {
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
            var imgLogo = new voltmx.ui.Image2({
                "centerX": "50%",
                "height": "100dp",
                "id": "imgLogo",
                "isVisible": false,
                "skin": "Copykonympbl5",
                "src": "logo_acme.png",
                "top": "0%",
                "width": "100dp",
                "zIndex": 11
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var lblTitle = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblTitle",
                "isVisible": true,
                "skin": "CopysknWelcome",
                "text": "AI SplitPay",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "5%",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 10
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var lblWelcome = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblWelcome",
                "isVisible": true,
                "skin": "CopysknWelcome",
                "text": "Welcome back",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "15%",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 10
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var tbxUsername = new voltmx.ui.TextBox2({
                "autoCapitalize": constants.TEXTBOX_AUTO_CAPITALIZE_NONE,
                "centerX": "50%",
                "height": "45dp",
                "id": "tbxUsername",
                "isVisible": true,
                "keyBoardStyle": constants.TEXTBOX_KEY_BOARD_STYLE_DEFAULT,
                "left": "0dp",
                "maxTextLength": 100,
                "placeholder": "Email",
                "right": 0,
                "secureTextEntry": false,
                "skin": "sknTxtBxGreyBG",
                "textInputMode": constants.TEXTBOX_INPUT_MODE_ANY,
                "top": "3%",
                "width": "89.80%",
                "zIndex": 3
            }, {
                "containerHeightMode": constants.TEXTBOX_FONT_METRICS_DRIVEN_HEIGHT,
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [2, 1, 0, 1],
                "paddingInPixel": false
            }, {
                "autoFilter": false,
                "keyboardActionLabel": constants.TEXTBOX_KEYBOARD_LABEL_DONE,
                "viewType": constants.TEXTBOX_VIEW_TYPE_DEFAULT
            });
            var tbxPassword = new voltmx.ui.TextBox2({
                "autoCapitalize": constants.TEXTBOX_AUTO_CAPITALIZE_NONE,
                "centerX": "50.00%",
                "height": "45dp",
                "id": "tbxPassword",
                "isVisible": true,
                "keyBoardStyle": constants.TEXTBOX_KEY_BOARD_STYLE_DEFAULT,
                "left": "0dp",
                "maxTextLength": 30,
                "placeholder": "Password",
                "right": 0,
                "secureTextEntry": true,
                "skin": "sknTxtBxGreyBG",
                "textInputMode": constants.TEXTBOX_INPUT_MODE_ANY,
                "top": "2%",
                "width": "89%",
                "zIndex": 3
            }, {
                "containerHeightMode": constants.TEXTBOX_FONT_METRICS_DRIVEN_HEIGHT,
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [2, 1, 0, 1],
                "paddingInPixel": false
            }, {
                "autoFilter": false,
                "keyboardActionLabel": constants.TEXTBOX_KEYBOARD_LABEL_DEFAULT,
                "viewType": constants.TEXTBOX_VIEW_TYPE_DEFAULT
            });
            var flxRememberMe = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerX": "71.11%",
                "clipBounds": false,
                "height": "5.50%",
                "id": "flxRememberMe",
                "isVisible": false,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "40%",
                "isModalContainer": false,
                "onClick": controller.AS_FlexContainer_ga1ff6ea66284ddd8ae66abafea8277f,
                "right": "5%",
                "skin": "CopyslFbox",
                "top": "0%",
                "width": "45%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxRememberMe.setDefaultUnit(voltmx.flex.DP);
            var lblRememberMe = new voltmx.ui.Label({
                "centerY": "50%",
                "id": "lblRememberMe",
                "isVisible": true,
                "left": "5%",
                "skin": "sknACMERememberMe",
                "text": "Remember Me",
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
            var imgRememberme = new voltmx.ui.Image2({
                "centerX": "84.98%",
                "centerY": "51.85%",
                "height": "20dp",
                "id": "imgRememberme",
                "imageWhenFailed": "checkbox_unselected.png",
                "isVisible": true,
                "left": 0,
                "skin": "Copykonympbl5",
                "src": "checkbox_active_1.png",
                "top": "0dp",
                "width": "25dp",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var imgUnselected = new voltmx.ui.Image2({
                "centerX": "84.91%",
                "centerY": "51.80%",
                "height": "20dp",
                "id": "imgUnselected",
                "isVisible": true,
                "left": 0,
                "skin": "Copykonympbl5",
                "src": "checkbox_inactive_1.png",
                "width": "25dp",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            flxRememberMe.add(lblRememberMe, imgRememberme, imgUnselected);
            var flxForgotSignUp = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_HEIGHT,
                "centerX": "50%",
                "clipBounds": false,
                "id": "flxForgotSignUp",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "1%",
                "width": "89%",
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxForgotSignUp.setDefaultUnit(voltmx.flex.DP);
            var btnForgotPassword = new voltmx.ui.Button({
                "focusSkin": "CopyCopysknFocusSecondaryAction",
                "id": "btnForgotPassword",
                "isVisible": true,
                "left": "0dp",
                "skin": "sknACMEForgotPassword",
                "text": "Forgot Password ?",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "displayText": true,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var btnSignup = new voltmx.ui.Button({
                "focusSkin": "CopyCopysknFocusSecondaryAction",
                "id": "btnSignup",
                "isVisible": true,
                "onClick": controller.AS_Button_hc1689fd87284cec818444aca38c828f,
                "right": 0,
                "skin": "sknACMEForgotPassword",
                "text": "Sign Up",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": null,
                "displayText": true,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            flxForgotSignUp.add(btnForgotPassword, btnSignup);
            var btnLogin = new voltmx.ui.Button({
                "centerX": "50.00%",
                "focusSkin": "CopyCopykonympsknprimaryActionFocus",
                "height": "50dp",
                "id": "btnLogin",
                "isVisible": true,
                "left": 0,
                "skin": "ButtonSkinNormal",
                "text": "Login",
                "top": "4%",
                "width": "89.78%",
                "zIndex": 3
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "displayText": true,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var flxSeparator = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": true,
                "height": "7%",
                "id": "flxSeparator",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "CopyslFbox",
                "top": "2%",
                "width": "100%",
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxSeparator.setDefaultUnit(voltmx.flex.DP);
            var lblSep2 = new voltmx.ui.Label({
                "centerY": "50%",
                "height": "1dp",
                "id": "lblSep2",
                "isVisible": true,
                "right": 20,
                "skin": "sknACMESeperator",
                "text": "Label",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "70.15%",
                "width": "38%",
                "zIndex": 11
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var lblOR = new voltmx.ui.Label({
                "centerX": "50%",
                "centerY": "50%",
                "id": "lblOR",
                "isVisible": true,
                "skin": "sknACMEOrSkin",
                "text": "OR",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 11
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var lblSep1 = new voltmx.ui.Label({
                "centerY": "50%",
                "height": "1dp",
                "id": "lblSep1",
                "isVisible": true,
                "left": 20,
                "skin": "sknACMESeperator",
                "text": "Label",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "70.15%",
                "width": "38%",
                "zIndex": 11
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            flxSeparator.add(lblSep2, lblOR, lblSep1);
            var flxGoogle = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerX": "50%",
                "clipBounds": false,
                "height": "40dp",
                "id": "flxGoogle",
                "isVisible": true,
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
            flxGoogle.setDefaultUnit(voltmx.flex.DP);
            var Image0da28b1dd61e24a = new voltmx.ui.Image2({
                "centerX": "20%",
                "centerY": "50%",
                "height": "30dp",
                "id": "Image0da28b1dd61e24a",
                "isVisible": true,
                "skin": "slImage",
                "src": "googleicon.png",
                "width": "30dp",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_FIT_TO_DIMENSIONS,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var Label0e92e314d548a49 = new voltmx.ui.Label({
                "centerY": "50%",
                "id": "Label0e92e314d548a49",
                "isVisible": true,
                "left": "10dp",
                "skin": "CopysknWelcome0gc7fd0fbd6c340",
                "text": "Continue with Google",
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
            flxGoogle.add(Image0da28b1dd61e24a, Label0e92e314d548a49);
            flxMain.add(imgLogo, lblTitle, lblWelcome, tbxUsername, tbxPassword, flxRememberMe, flxForgotSignUp, btnLogin, flxSeparator, flxGoogle);
            this.add(flxMain);
        };
        return [{
            "addWidgets": addWidgetsfrmLogin,
            "enabledForIdleTimeout": false,
            "id": "frmLogin",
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