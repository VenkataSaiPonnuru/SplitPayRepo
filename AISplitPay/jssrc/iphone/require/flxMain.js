define("flxMain", function() {
    return function(controller) {
        var flxMain = new voltmx.ui.FlexContainer({
            "autogrowMode": voltmx.flex.AUTOGROW_NONE,
            "clipBounds": false,
            "height": "100%",
            "id": "flxMain",
            "isVisible": true,
            "layoutType": voltmx.flex.FLOW_VERTICAL,
            "left": "0dp",
            "isModalContainer": false,
            "skin": "sknTransBG",
            "top": "0dp",
            "width": "100%",
            "appName": "AISplitPay"
        }, {
            "paddingInPixel": false
        }, {});
        flxMain.setDefaultUnit(voltmx.flex.DP);
        var imgIcon = new voltmx.ui.Image2({
            "centerX": "50%",
            "height": "150dp",
            "id": "imgIcon",
            "isVisible": true,
            "left": "0dp",
            "skin": "slImage",
            "src": "welcome_icon1.png",
            "top": "20%",
            "width": "150dp",
            "zIndex": 1
        }, {
            "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
            "padding": [0, 0, 0, 0],
            "paddingInPixel": false
        }, {});
        var lblText = new voltmx.ui.Label({
            "centerX": "49.97%",
            "id": "lblText",
            "isVisible": true,
            "left": "0dp",
            "skin": "sknlblwhite",
            "text": "Label",
            "textStyle": {},
            "top": "10%",
            "width": voltmx.flex.USE_PREFERRED_SIZE,
            "zIndex": 1
        }, {
            "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
            "padding": [0, 0, 0, 0],
            "paddingInPixel": false
        }, {
            "textCopyable": false,
            "wrapping": constants.WIDGET_TEXT_WORD_WRAP
        });
        var ButtonRound = new voltmx.ui.Button({
            "centerX": "50%",
            "centerY": "30%",
            "height": "40dp",
            "id": "ButtonRound",
            "isVisible": true,
            "onClick": controller.AS_Button_a3e41ccf1cb44b45935ee8a52885da89,
            "right": "10dp",
            "skin": "ButtonSkinNormal",
            "text": "Get Started",
            "width": "70%",
            "zIndex": 1
        }, {
            "contentAlignment": constants.CONTENT_ALIGN_CENTER,
            "displayText": true,
            "padding": [0, 0, 0, 0],
            "paddingInPixel": false
        }, {
            "showProgressIndicator": true
        });
        flxMain.add(imgIcon, lblText, ButtonRound);
        return flxMain;
    }
})